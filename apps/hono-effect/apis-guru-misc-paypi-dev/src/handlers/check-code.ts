import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('123456'))),
        email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('test@test.com'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
