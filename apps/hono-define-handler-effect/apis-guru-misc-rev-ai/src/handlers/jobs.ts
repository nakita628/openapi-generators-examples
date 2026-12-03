import { Hono } from 'hono'
import {
  getJobsHandler,
  postJobsHandler,
  getJobsIdHandler,
  deleteJobsIdHandler,
  getJobsIdCaptionsHandler,
  getJobsIdTranscriptHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    getJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs',
    postJobsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:id',
    getJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/jobs/:id',
    deleteJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:id/captions',
    getJobsIdCaptionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:id/transcript',
    getJobsIdTranscriptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
