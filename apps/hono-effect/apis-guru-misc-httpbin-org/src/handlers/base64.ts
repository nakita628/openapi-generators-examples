import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const base64Handler = new Hono().get(
  '/base64/:value',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('SFRUUEJJTiBpcyBhd2Vzb21l')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
