import { Hono } from 'hono'
import {
  postJobsJobIdTargetsHandler,
  putJobsJobIdCancelHandler,
  getJobsJobIdHandler,
  putJobsJobIdHandler,
  deleteJobsJobIdHandler,
  patchJobsJobIdHandler,
  getJobsJobIdJobDocumentHandler,
  getJobsJobIdThingsHandler,
  getJobsHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .post(
    '/jobs/:jobId/targets',
    postJobsJobIdTargetsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:jobId/cancel',
    putJobsJobIdCancelHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId',
    getJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:jobId',
    putJobsJobIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/jobs/:jobId',
    deleteJobsJobIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/jobs/:jobId',
    patchJobsJobIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId/job-document',
    getJobsJobIdJobDocumentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId/things',
    getJobsJobIdThingsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs',
    getJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
