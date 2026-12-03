import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateWebhookRequestSchema, UpdateWebhookRequestSchema } from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    sValidator(
      'query',
      z.object({
        'scope-id': z.uuid(),
        'scope-type': z.literal('project'),
        'is-enabled': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook', sValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhook/:webhook_id', sValidator('param', z.object({ webhook_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhook/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
