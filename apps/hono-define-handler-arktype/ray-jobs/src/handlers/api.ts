import { Hono } from 'hono'
import {
  getApiVersionHandler,
  getApiJobsHandler,
  postApiJobsHandler,
  getApiJobsSubmissionIdHandler,
  deleteApiJobsSubmissionIdHandler,
  postApiJobsSubmissionIdStopHandler,
  getApiJobsSubmissionIdLogsHandler,
  getApiJobsSubmissionIdLogsTailHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/version',
    getApiVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs',
    getApiJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs',
    postApiJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:submission_id',
    getApiJobsSubmissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/jobs/:submission_id',
    deleteApiJobsSubmissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:submission_id/stop',
    postApiJobsSubmissionIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:submission_id/logs',
    getApiJobsSubmissionIdLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:submission_id/logs/tail',
    getApiJobsSubmissionIdLogsTailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
