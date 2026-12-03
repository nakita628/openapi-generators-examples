import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { QuerySchema } from '../components'

export const queryHandler = new Hono().post(
  '/Query',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(QuerySchema)),
  (c) => { throw new Error('Not implemented') },
)
