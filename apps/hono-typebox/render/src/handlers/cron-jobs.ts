import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cronJobsHandler = new Hono()
  .post(
    '/cron-jobs/:cronJobId/runs',
    tbValidator('param', Type.Object({ cronJobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cron-jobs/:cronJobId/runs',
    tbValidator('param', Type.Object({ cronJobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
