import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        eventId: Schema.String.check(Schema.isPattern(/^evt-[0-9a-z]{20}$/)).annotate({
          jsonSchemaExamples: ['evt-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
