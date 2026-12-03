import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  describeRoute({ responses: { '200': { description: '' } } }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{"foo":"bar"}'))),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
