import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const messagesHandler = new Hono().get(
  '/messages/scheduled_broadcasts',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        end_time: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2018-09-01T00:00:00-04:00'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
