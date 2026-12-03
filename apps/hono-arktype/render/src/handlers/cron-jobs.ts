import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cronJobsHandler = new Hono()
  .post('/cron-jobs/:cronJobId/runs', sValidator('param', type({ cronJobId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/cron-jobs/:cronJobId/runs',
    sValidator('param', type({ cronJobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
