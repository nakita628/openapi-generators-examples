import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hookEventsHandler = new Hono()
  .get('/hook_events', (c) => { throw new Error('Not implemented') })
  .get(
    '/hook_events/:subject_type',
    sValidator('param', z.object({ subject_type: z.enum(['repository', 'workspace']) })),
    (c) => { throw new Error('Not implemented') },
  )
