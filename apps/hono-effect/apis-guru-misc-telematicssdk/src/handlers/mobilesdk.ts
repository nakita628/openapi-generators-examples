import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const mobilesdkHandler = new Hono().get(
  '/mobilesdk/stage/track/get_track/v1',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        trackToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
