import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ service_id: 'string', application_id: 'string' })),
    sValidator(
      'query',
      type({
        state: 'string',
        redirect_uri: 'string',
        'scope?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vault/callback', sValidator('query', type({ state: 'string', code: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/vault/connections',
    sValidator(
      'query',
      type({
        'api?': 'string',
        'configured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', type({ service_id: 'string', unified_api: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', type({ service_id: 'string', unified_api: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', type({ service_id: 'string', unified_api: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id',
    sValidator('param', type({ service_id: 'string', unified_api: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/import',
    sValidator('param', type({ service_id: 'string', unified_api: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    sValidator('json', ConnectionImportDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/token',
    sValidator('param', type({ service_id: 'string', unified_api: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    sValidator('json', type({ '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator('param', type({ unified_api: 'string', service_id: 'string', resource: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator('param', type({ service_id: 'string', unified_api: 'string', resource: 'string' })),
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    sValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers',
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/consumers',
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    sValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id',
    sValidator('param', type({ consumer_id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/consumers/:consumer_id',
    sValidator('param', type({ consumer_id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/consumers/:consumer_id',
    sValidator('param', type({ consumer_id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    sValidator('json', UpdateConsumerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id/stats',
    sValidator('param', type({ consumer_id: 'string' })),
    sValidator('query', type({ start_datetime: 'string', end_datetime: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/logs',
    sValidator(
      'query',
      type({
        'filter?': type({
          'connector_id?': 'string | null',
          'exclude_unified_apis?': 'string | null',
          'status_code?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).or('null'),
          ),
        }),
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    sValidator('header', type({ 'x-apideck-app-id': 'string', 'x-apideck-consumer-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/revoke/:service_id/:application_id',
    sValidator('param', type({ service_id: 'string', application_id: 'string' })),
    sValidator('query', type({ state: 'string', redirect_uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/sessions',
    sValidator('header', type({ 'x-apideck-consumer-id': 'string', 'x-apideck-app-id': 'string' })),
    sValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
