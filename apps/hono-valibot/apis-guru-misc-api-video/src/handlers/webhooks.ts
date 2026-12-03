import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhooksCreatePayloadSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      v.object({
        events: v.optional(v.string()),
        currentPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', sValidator('json', WebhooksCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:webhookId', sValidator('param', v.object({ webhookId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
