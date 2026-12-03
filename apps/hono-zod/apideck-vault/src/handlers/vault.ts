import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ConnectionSchema,
  ConnectionImportDataSchema,
  ConsumerSchema,
  SessionSchema,
  UpdateConsumerRequestSchema,
} from '../components'

export const vaultHandler = new Hono()
  .get(
    '/vault/authorize/:service_id/:application_id',
    sValidator('param', z.object({ service_id: z.string(), application_id: z.string() })),
    sValidator(
      'query',
      z.object({
        state: z.string(),
        redirect_uri: z.string(),
        scope: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/callback',
    sValidator('query', z.object({ state: z.string(), code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections',
    sValidator(
      'query',
      z.object({ api: z.string().exactOptional(), configured: z.stringbool().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/import',
    sValidator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    sValidator('json', ConnectionImportDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/token',
    sValidator('param', z.object({ service_id: z.string(), unified_api: z.string() })),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    sValidator('json', z.strictObject({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator(
      'param',
      z.object({ unified_api: z.string(), service_id: z.string(), resource: z.string() }),
    ),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator(
      'param',
      z.object({ service_id: z.string(), unified_api: z.string(), resource: z.string() }),
    ),
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers',
    sValidator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/consumers',
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    sValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id',
    sValidator('param', z.object({ consumer_id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/consumers/:consumer_id',
    sValidator('param', z.object({ consumer_id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/consumers/:consumer_id',
    sValidator('param', z.object({ consumer_id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    sValidator('json', UpdateConsumerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id/stats',
    sValidator('param', z.object({ consumer_id: z.string() })),
    sValidator('query', z.object({ start_datetime: z.string(), end_datetime: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/logs',
    sValidator(
      'query',
      z.object({
        filter: z
          .object({
            connector_id: z
              .string()
              .nullable()
              .meta({ examples: ['crm+salesforce'] })
              .exactOptional(),
            exclude_unified_apis: z
              .string()
              .nullable()
              .meta({ examples: ['vault,proxy'] })
              .exactOptional(),
            status_code: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .nullable()
                  .meta({ examples: [201] }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-apideck-app-id': z.string(), 'x-apideck-consumer-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/revoke/:service_id/:application_id',
    sValidator('param', z.object({ service_id: z.string(), application_id: z.string() })),
    sValidator('query', z.object({ state: z.string(), redirect_uri: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/sessions',
    sValidator(
      'header',
      z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
    ),
    sValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
