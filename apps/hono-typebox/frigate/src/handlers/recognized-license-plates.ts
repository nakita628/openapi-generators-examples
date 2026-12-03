import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const recognizedLicensePlatesHandler = new Hono().get(
  '/recognized_license_plates',
  tbValidator(
    'query',
    Type.Object({
      split_joined: Type.Optional(
        Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
