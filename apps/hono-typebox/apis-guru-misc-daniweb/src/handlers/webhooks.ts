import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const webhooksHandler = new Hono()
  .get('/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks',
    tbValidator(
      'form',
      Type.Object({
        bubbled: Type.Optional(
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
        event: Type.Union([
          Type.Literal('conversation_message'),
          Type.Literal('conversation_seen'),
          Type.Literal('group_update'),
          Type.Literal('group_message'),
          Type.Literal('group_seen'),
          Type.Literal('user_online'),
          Type.Literal('user_update'),
        ]),
        name: Type.String(),
        object_id: Type.Optional(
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
        uri: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:ID',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
