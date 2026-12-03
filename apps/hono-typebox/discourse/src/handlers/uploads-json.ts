import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  tbValidator(
    'form',
    Type.Object(
      {
        upload_type: Type.Union([
          Type.Literal('avatar'),
          Type.Literal('profile_background'),
          Type.Literal('card_background'),
          Type.Literal('custom_emoji'),
          Type.Literal('composer'),
        ]),
        user_id: Type.Optional(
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
        synchronous: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        file: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
