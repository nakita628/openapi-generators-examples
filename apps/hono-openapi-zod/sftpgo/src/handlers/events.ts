import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(FsEventSchema)) },
            'text/csv': { schema: resolver(z.string()) },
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
      z.object({
        start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FsEventActionSchema),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ssh_cmd: z.string().exactOptional(),
        fs_provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
            ]),
          )
          .meta({
            description:
              'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
          })
          .exactOptional(),
        bucket: z.string().exactOptional(),
        endpoint: z.string().exactOptional(),
        protocols: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventProtocolsSchema),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3)]),
                )
                .meta({
                  description:
                    'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
                }),
            ),
          )
          .exactOptional(),
        instance_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(ProviderEventSchema)) },
            'text/csv': { schema: resolver(z.string()) },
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
      z.object({
        start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProviderEventActionSchema),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        object_name: z.string().exactOptional(),
        object_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProviderEventObjectTypeSchema),
          )
          .exactOptional(),
        instance_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.stringbool().default(false).exactOptional(),
        omit_object_data: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(LogEventSchema)) },
            'text/csv': { schema: resolver(z.string()) },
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
      z.object({
        start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        events: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
                )
                .meta({
                  description:
                    'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
                }),
            ),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        protocols: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventProtocolsSchema),
          )
          .exactOptional(),
        instance_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
