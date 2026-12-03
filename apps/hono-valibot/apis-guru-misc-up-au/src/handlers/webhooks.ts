import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateWebhookRequestSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', sValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/webhooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:webhookId/logs',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'page[size]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/ping',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
