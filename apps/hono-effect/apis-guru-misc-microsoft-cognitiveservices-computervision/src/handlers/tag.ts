import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ImageUrlSchema } from '../components'

export const tagHandler = new Hono().post(
  '/tag',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('en')),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
