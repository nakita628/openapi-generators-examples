import { Hono } from 'hono'
import {
  getJobsJobIdHandler,
  putJobsJobIdDatesHandler,
  getJobsJobIdFilesHandler,
  postJobsJobIdFilesOutputHandler,
  getJobsJobIdFilesFileIdHandler,
  putJobsJobIdInstructionsHandler,
  putJobsJobIdStatusHandler,
  putJobsJobIdVendorHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs/:jobId',
    getJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:jobId/dates',
    putJobsJobIdDatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId/files',
    getJobsJobIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:jobId/files/output',
    postJobsJobIdFilesOutputHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId/files/:fileId',
    getJobsJobIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:jobId/instructions',
    putJobsJobIdInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:jobId/status',
    putJobsJobIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:jobId/vendor',
    putJobsJobIdVendorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
