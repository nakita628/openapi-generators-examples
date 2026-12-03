import { Hono } from 'hono'
import { getJobsDbClockHandler, getJobsCompletedCountByTagHandler } from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs/db_clock',
    getJobsDbClockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/completed/count_by_tag',
    getJobsCompletedCountByTagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
