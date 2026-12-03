import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    describeRoute({
      operationId: 'api-get',
      summary: 'Get a reminder',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ dueDate: v.nullable(v.string()) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        version: v.pipe(v.string(), v.regex(/^1$/)),
        fileId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    describeRoute({
      operationId: 'api-set',
      summary: 'Set a reminder',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder updated',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '201': {
          description: 'Reminder created successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Creating reminder is not possible',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        version: v.pipe(v.string(), v.regex(/^1$/)),
        fileId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        dueDate: v.pipe(v.string(), v.description('ISO 8601 formatted date time string')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    describeRoute({
      operationId: 'api-remove',
      summary: 'Remove a reminder',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder deleted successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'Reminder not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        version: v.pipe(v.string(), v.regex(/^1$/)),
        fileId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
