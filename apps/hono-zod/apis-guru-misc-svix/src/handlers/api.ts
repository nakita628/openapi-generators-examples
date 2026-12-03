import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AppPortalAccessInSchema,
  ApplicationInSchema,
  ApplicationTokenExpireInSchema,
  EndpointHeadersInSchema,
  EndpointHeadersPatchInSchema,
  EndpointInSchema,
  EndpointSecretRotateInSchema,
  EndpointTransformationInSchema,
  EndpointUpdateSchema,
  EventTypeInSchema,
  EventTypeUpdateSchema,
  IntegrationInSchema,
  IntegrationUpdateSchema,
  MessageInSchema,
  OrderingSchema,
  RecoverInSchema,
  ReplayInSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/app/',
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        order: OrderingSchema.default('descending').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/',
    sValidator(
      'query',
      z.object({
        get_if_exists: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({
                description:
                  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
              }),
          )
          .exactOptional(),
        status_code_class: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(100),
                  z.literal(200),
                  z.literal(300),
                  z.literal(400),
                  z.literal(500),
                ]),
              )
              .nullable()
              .meta({
                description:
                  'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
              }),
          )
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({
                description:
                  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
              }),
          )
          .exactOptional(),
        status_code_class: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(100),
                  z.literal(200),
                  z.literal(300),
                  z.literal(400),
                  z.literal(500),
                ]),
              )
              .nullable()
              .meta({
                description:
                  'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
              }),
          )
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        order: OrderingSchema.default('descending').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EndpointHeadersInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EndpointHeadersPatchInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({
                description:
                  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
              }),
          )
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', RecoverInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/replay-missing/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', ReplayInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EndpointTransformationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', IntegrationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
      'param',
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
      'param',
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', IntegrationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
      'param',
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/key/',
    sValidator(
      'param',
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/:integ_id/key/rotate/',
    sValidator(
      'param',
      z.object({
        integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator('query', z.object({ with_content: z.stringbool().default(true).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/',
    sValidator(
      'param',
      z.object({
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({
                description:
                  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
              }),
          )
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/',
    sValidator(
      'param',
      z.object({
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content/',
    sValidator(
      'param',
      z.object({
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content/',
    sValidator(
      'param',
      z.object({
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/',
    sValidator(
      'param',
      z.object({
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/attempt/',
    sValidator(
      'param',
      z.object({
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ examples: ['project_1337'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({
                description:
                  'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
              }),
          )
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend/',
    sValidator(
      'param',
      z.object({
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', AppPortalAccessInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app/:app_id/expire-all/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', ApplicationTokenExpireInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/dashboard-access/:app_id/',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/logout/',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/',
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .nullable()
          .meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        order: OrderingSchema.default('descending').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/:task_id/',
    sValidator(
      'param',
      z.object({ task_id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/',
    sValidator(
      'query',
      z.object({
        iterator: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({ examples: ['user.signup'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(250),
          )
          .default(50)
          .exactOptional(),
        with_content: z.stringbool().default(false).exactOptional(),
        include_archived: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type/',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name/',
    sValidator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name/',
    sValidator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    sValidator('json', EventTypeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name/',
    sValidator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    sValidator('query', z.object({ expunge: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health/',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .nullable()
          .meta({ description: "The request's idempotency key" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
