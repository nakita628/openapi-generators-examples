import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TrelloIDSchema, MemberFieldsSchema, TokenFieldsSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([TokenFieldsSchema], { default: 'all' })),
        webhooks: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String()),
        callbackURL: Type.String(),
        idModel: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ token: Type.String(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ token: Type.String(), idWebhook: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String()),
        callbackURL: Type.Optional(Type.String()),
        idModel: Type.Optional(TrelloIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ token: Type.String(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tokens/:token/', tbValidator('param', Type.Object({ token: Type.String() })), (c) => { throw new Error('Not implemented') })
