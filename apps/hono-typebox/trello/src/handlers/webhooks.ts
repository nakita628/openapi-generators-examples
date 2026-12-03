import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TrelloIDSchema } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/',
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String({ minLength: 0, maxLength: 16384 })),
        callbackURL: Type.String(),
        idModel: TrelloIDSchema,
        active: Type.Optional(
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
  .get('/webhooks/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String({ minLength: 0, maxLength: 16384 })),
        callbackURL: Type.Optional(Type.String()),
        idModel: Type.Optional(TrelloIDSchema),
        active: Type.Optional(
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
  .delete('/webhooks/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:id/:field',
    tbValidator(
      'param',
      Type.Object({
        id: TrelloIDSchema,
        field: Type.Union([
          Type.Literal('active'),
          Type.Literal('callbackURL'),
          Type.Literal('description'),
          Type.Literal('idModel'),
          Type.Literal('consecutiveFailures'),
          Type.Literal('firstConsecutiveFailDate'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
