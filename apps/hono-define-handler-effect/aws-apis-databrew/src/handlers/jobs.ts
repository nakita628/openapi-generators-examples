import { Hono } from 'hono'
import {
  getJobsNameHandler,
  deleteJobsNameHandler,
  getJobsNameJobRunRunIdHandler,
  getJobsNameJobRunsHandler,
  getJobsHandler,
  postJobsNameStartJobRunHandler,
  postJobsNameJobRunRunIdStopJobRunHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs/:name',
    getJobsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/jobs/:name',
    deleteJobsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:name/jobRun/:runId',
    getJobsNameJobRunRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:name/jobRuns',
    getJobsNameJobRunsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs',
    getJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:name/startJobRun',
    postJobsNameStartJobRunHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:name/jobRun/:runId/stopJobRun',
    postJobsNameJobRunRunIdStopJobRunHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
