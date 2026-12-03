import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { FeatureSchema } from '../components'

export const clutterHandler = new Hono().post(
  '/clutter/add',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        features: Schema.optionalKey(Schema.Array(FeatureSchema)),
        name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Clutter'))),
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('FeatureCollection'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
