import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateWebhookRequestSchema, UpdateWebhookRequestSchema } from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    tbValidator(
      'query',
      Type.Object({
        'scope-id': Type.String({ format: 'uuid' }),
        'scope-type': Type.Literal('project'),
        'is-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhook', tbValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhook/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
