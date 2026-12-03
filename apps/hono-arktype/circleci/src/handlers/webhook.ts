import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateWebhookRequestSchema, UpdateWebhookRequestSchema } from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    sValidator(
      'query',
      type({
        'scope-id': 'string.uuid',
        'scope-type': "'project'",
        'is-enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook', sValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhook/:webhook_id', sValidator('param', type({ webhook_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhook/:webhook_id',
    sValidator('param', type({ webhook_id: 'string.uuid' })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/:webhook_id',
    sValidator('param', type({ webhook_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
