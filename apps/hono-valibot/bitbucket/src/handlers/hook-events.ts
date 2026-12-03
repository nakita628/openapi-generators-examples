import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hookEventsHandler = new Hono()
  .get('/hook_events', (c) => { throw new Error('Not implemented') })
  .get(
    '/hook_events/:subject_type',
    sValidator('param', v.object({ subject_type: v.picklist(['repository', 'workspace']) })),
    (c) => { throw new Error('Not implemented') },
  )
