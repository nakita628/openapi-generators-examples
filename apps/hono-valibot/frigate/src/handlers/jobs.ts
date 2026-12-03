import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const jobsHandler = new Hono()
  .get('/jobs/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/export/:export_id',
    sValidator('param', v.object({ export_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
