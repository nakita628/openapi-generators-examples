import { Hono } from 'hono'
import {
  getJobsHandler,
  postJobsHandler,
  getJobsCountHandler,
  getJobsIdHandler,
  postJobsIdHandler,
  deleteJobsIdHandler,
  putJobsIdActivateHandler,
  putJobsIdStartHandler,
  putJobsIdStopHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    getJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs',
    postJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/count',
    getJobsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:id',
    getJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:id',
    postJobsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/jobs/:id',
    deleteJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:id/activate',
    putJobsIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:id/start',
    putJobsIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:id/stop',
    putJobsIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
