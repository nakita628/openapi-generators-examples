import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebhooksCreatePayloadSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      z.object({
        events: z.string().exactOptional(),
        currentPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', sValidator('json', WebhooksCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:webhookId', sValidator('param', z.object({ webhookId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
