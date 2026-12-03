import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hookEventsHandler = new Hono()
  .get('/hook_events', (c) => { throw new Error('Not implemented') })
  .get(
    '/hook_events/:subject_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subject_type: Schema.Literals(['repository', 'workspace']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
