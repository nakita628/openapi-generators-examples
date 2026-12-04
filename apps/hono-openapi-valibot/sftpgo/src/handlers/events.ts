import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EventProtocolsSchema,
  FsEventActionSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
  FsEventSchema,
  ProviderEventSchema,
  LogEventSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/fs',
    describeRoute({
      tags: ['events'],
      summary: 'Get filesystem events',
      description:
        'Returns an array with one or more filesystem events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_fs_events',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(v.array(FsEventSchema)) },
            'text/csv': { schema: resolver(v.string()) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      v.object({
        start_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          '0',
        ),
        end_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          '0',
        ),
        actions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FsEventActionSchema),
          ),
        ),
        username: v.optional(v.string()),
        ip: v.optional(v.string()),
        ssh_cmd: v.optional(v.string()),
        fs_provider: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [0, 1, 2, 3, 4, 5, 6],
                description:
                  'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
              ]),
            ),
            v.description(
              'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
            ),
          ),
        ),
        bucket: v.optional(v.string()),
        endpoint: v.optional(v.string()),
        protocols: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EventProtocolsSchema),
          ),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                enum: [1, 2, 3],
                description:
                  'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({
                    type: 'integer',
                    enum: [1, 2, 3],
                    description:
                      'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
                  }),
                  v.transform((input) => Number(input)),
                  v.union([v.literal(1), v.literal(2), v.literal(3)]),
                ),
                v.description(
                  'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
                ),
              ),
            ),
          ),
        ),
        instance_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        from_id: v.optional(v.string()),
        role: v.optional(v.string()),
        csv_export: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/provider',
    describeRoute({
      tags: ['events'],
      summary: 'Get provider events',
      description:
        'Returns an array with one or more provider events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_provider_events',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(v.array(ProviderEventSchema)) },
            'text/csv': { schema: resolver(v.string()) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      v.object({
        start_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          '0',
        ),
        end_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          '0',
        ),
        actions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ProviderEventActionSchema),
          ),
        ),
        username: v.optional(v.string()),
        ip: v.optional(v.string()),
        object_name: v.optional(v.string()),
        object_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ProviderEventObjectTypeSchema),
          ),
        ),
        instance_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        from_id: v.optional(v.string()),
        role: v.optional(v.string()),
        csv_export: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        omit_object_data: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/logs',
    describeRoute({
      tags: ['events'],
      summary: 'Get log events',
      description:
        'Returns an array with one or more log events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_log_events',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(v.array(LogEventSchema)) },
            'text/csv': { schema: resolver(v.string()) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      v.object({
        start_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          '0',
        ),
        end_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          ),
          '0',
        ),
        events: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: {
                type: 'integer',
                enum: [1, 2, 3, 4, 5],
                description:
                  'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
              },
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({
                    type: 'integer',
                    enum: [1, 2, 3, 4, 5],
                    description:
                      'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
                  }),
                  v.transform((input) => Number(input)),
                  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
                ),
                v.description(
                  'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
                ),
              ),
            ),
          ),
        ),
        username: v.optional(v.string()),
        ip: v.optional(v.string()),
        protocols: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EventProtocolsSchema),
          ),
        ),
        instance_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        from_id: v.optional(v.string()),
        role: v.optional(v.string()),
        csv_export: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
