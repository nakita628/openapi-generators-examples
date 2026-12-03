import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cronJobsHandler = new Hono()
  .post(
    '/cron-jobs/:cronJobId/runs',
    sValidator('param', z.object({ cronJobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cron-jobs/:cronJobId/runs',
    sValidator('param', z.object({ cronJobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
