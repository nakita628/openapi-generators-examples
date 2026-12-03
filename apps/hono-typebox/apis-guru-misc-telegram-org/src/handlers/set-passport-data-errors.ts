import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PassportElementErrorSchema } from '../components'

export const setPassportDataErrorsHandler = new Hono().post(
  '/setPassportDataErrors',
  tbValidator(
    'json',
    Type.Object({
      errors: Type.Array(PassportElementErrorSchema, {
        description: 'A JSON-serialized array describing the errors',
      }),
      user_id: Type.Integer({ description: 'User identifier' }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      errors: Type.Array(PassportElementErrorSchema, {
        description: 'A JSON-serialized array describing the errors',
      }),
      user_id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
