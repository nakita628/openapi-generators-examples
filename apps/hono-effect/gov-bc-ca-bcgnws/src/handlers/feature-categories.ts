import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const featureCategoriesHandler = new Hono().get(
  '/featureCategories',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        outputFormat: Schema.Literals(['json', 'xml']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
