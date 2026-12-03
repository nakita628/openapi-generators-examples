import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  UpdateWebhookRequestSchema,
} from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook/logs',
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
        'filter?': type({
          'consumer_id?': 'string | null',
          'entity_type?': 'string | null',
          'event_type?': 'string | null',
          'exclude_apis?': 'string | null',
          'service?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(type({ 'id?': 'string' })).or('null'),
          ),
        }),
      }),
    ),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/w/:id/:serviceId',
    sValidator('param', type({ id: 'string', serviceId: 'string' })),
    sValidator('query', type({ 'e?': 'string' })),
    sValidator(
      'json',
      type(ResolveWebhookEventRequestSchema).or(ResolveWebhookEventsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks',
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
    '/webhook/webhooks',
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhook/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-apideck-app-id': 'string' })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/execute/:serviceId',
    sValidator('param', type({ id: 'string', serviceId: 'string' })),
    sValidator(
      'json',
      type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/x/:serviceId',
    sValidator('param', type({ id: 'string', serviceId: 'string' })),
    sValidator('query', type({ 'l_id?': 'string', 'e?': 'string' })),
    sValidator(
      'json',
      type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
