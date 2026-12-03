import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ service_id: v.string(), application_id: v.string() })),
    sValidator(
      'query',
      v.object({
        state: v.string(),
        redirect_uri: v.string(),
        scope: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/callback',
    sValidator('query', v.object({ state: v.string(), code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections',
    sValidator(
      'query',
      v.partial(
        v.object({
          api: v.string(),
          configured: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', v.object({ service_id: v.string(), unified_api: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', v.object({ service_id: v.string(), unified_api: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', v.object({ service_id: v.string(), unified_api: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', v.object({ service_id: v.string(), unified_api: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/import',
    sValidator('param', v.object({ service_id: v.string(), unified_api: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    sValidator('json', ConnectionImportDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/token',
    sValidator('param', v.object({ service_id: v.string(), unified_api: v.string() })),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    sValidator('json', v.partial(v.strictObject({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator(
      'param',
      v.object({ unified_api: v.string(), service_id: v.string(), resource: v.string() }),
    ),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator(
      'param',
      v.object({ service_id: v.string(), unified_api: v.string(), resource: v.string() }),
    ),
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/consumers',
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    sValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id',
    sValidator('param', v.object({ consumer_id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/consumers/:consumer_id',
    sValidator('param', v.object({ consumer_id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/consumers/:consumer_id',
    sValidator('param', v.object({ consumer_id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    sValidator('json', UpdateConsumerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id/stats',
    sValidator('param', v.object({ consumer_id: v.string() })),
    sValidator('query', v.object({ start_datetime: v.string(), end_datetime: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/logs',
    sValidator(
      'query',
      v.object({
        filter: v.optional(
          v.partial(
            v.object({
              connector_id: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['crm+salesforce'] }),
              ),
              exclude_unified_apis: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['vault,proxy'] }),
              ),
              status_code: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                  ),
                ),
                v.metadata({ examples: [201] }),
              ),
            }),
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({ 'x-apideck-app-id': v.string(), 'x-apideck-consumer-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/revoke/:service_id/:application_id',
    sValidator('param', v.object({ service_id: v.string(), application_id: v.string() })),
    sValidator('query', v.object({ state: v.string(), redirect_uri: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/sessions',
    sValidator(
      'header',
      v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
    ),
    sValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
