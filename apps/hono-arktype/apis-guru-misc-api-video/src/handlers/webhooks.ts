import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WebhooksCreatePayloadSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      type({
        'events?': 'string',
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', sValidator('json', WebhooksCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:webhookId', sValidator('param', type({ webhookId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/webhooks/:webhookId', sValidator('param', type({ webhookId: 'string' })), (c) => { throw new Error('Not implemented') })
