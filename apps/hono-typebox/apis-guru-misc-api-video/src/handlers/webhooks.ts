import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WebhooksCreatePayloadSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator(
      'query',
      Type.Object({
        events: Type.Optional(Type.String()),
        currentPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
  .post('/webhooks', tbValidator('json', WebhooksCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
