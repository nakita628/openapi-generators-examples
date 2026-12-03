import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jobsHandler = new Hono()
  .get('/jobs/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/export/:export_id',
    sValidator('param', z.object({ export_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
