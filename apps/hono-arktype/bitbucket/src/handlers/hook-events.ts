import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hookEventsHandler = new Hono()
  .get('/hook_events', (c) => { throw new Error('Not implemented') })
  .get(
    '/hook_events/:subject_type',
    sValidator('param', type({ subject_type: "'repository' | 'workspace'" })),
    (c) => { throw new Error('Not implemented') },
  )
