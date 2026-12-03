import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cronJobsHandler = new Hono()
  .post(
    '/cron-jobs/:cronJobId/runs',
    sValidator('param', v.object({ cronJobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cron-jobs/:cronJobId/runs',
    sValidator('param', v.object({ cronJobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
