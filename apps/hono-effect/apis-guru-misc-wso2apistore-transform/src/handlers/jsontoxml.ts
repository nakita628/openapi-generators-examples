import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{"foo":"bar"}'))),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
