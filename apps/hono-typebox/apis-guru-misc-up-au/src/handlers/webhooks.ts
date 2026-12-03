import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateWebhookRequestSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator(
      'query',
      Type.Object({
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', tbValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/webhooks/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:webhookId/logs',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/ping',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
