import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  WebhooksWebhookCreatePayloadSchema,
  WebhooksWebhookUpdatePayloadSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks', sValidator('query', type({ 'filters?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/webhooks', sValidator('json', WebhooksWebhookCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WebhooksWebhookUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
