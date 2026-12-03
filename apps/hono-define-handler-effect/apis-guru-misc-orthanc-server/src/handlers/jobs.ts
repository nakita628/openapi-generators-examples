import { Hono } from 'hono'
import {
  getJobsHandler,
  getJobsIdHandler,
  postJobsIdCancelHandler,
  postJobsIdPauseHandler,
  postJobsIdResubmitHandler,
  postJobsIdResumeHandler,
  getJobsIdKeyHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    getJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:id',
    getJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:id/cancel',
    postJobsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:id/pause',
    postJobsIdPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:id/resubmit',
    postJobsIdResubmitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:id/resume',
    postJobsIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:id/:key',
    getJobsIdKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
