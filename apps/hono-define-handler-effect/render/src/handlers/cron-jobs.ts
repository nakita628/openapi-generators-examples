import { Hono } from 'hono'
import { postCronJobsCronJobIdRunsHandler, deleteCronJobsCronJobIdRunsHandler } from '../routes'

export const cronJobsHandler = new Hono()
  .post(
    '/cron-jobs/:cronJobId/runs',
    postCronJobsCronJobIdRunsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cron-jobs/:cronJobId/runs',
    deleteCronJobsCronJobIdRunsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
