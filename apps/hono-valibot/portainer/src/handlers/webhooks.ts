import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  WebhooksWebhookCreatePayloadSchema,
  WebhooksWebhookUpdatePayloadSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks', sValidator('query', v.partial(v.object({ filters: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/webhooks', sValidator('json', WebhooksWebhookCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', WebhooksWebhookUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
