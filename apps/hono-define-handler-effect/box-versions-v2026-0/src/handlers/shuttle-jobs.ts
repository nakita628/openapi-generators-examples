import { Hono } from 'hono'
import {
  getShuttleJobsHandler,
  postShuttleJobsHandler,
  getShuttleJobsShuttleJobIdHandler,
  putShuttleJobsShuttleJobIdHandler,
  deleteShuttleJobsShuttleJobIdHandler,
  postShuttleJobsShuttleJobIdStartHandler,
  postShuttleJobsShuttleJobIdStopHandler,
  postShuttleJobsShuttleJobIdPrepareMigrationHandler,
} from '../routes'

export const shuttleJobsHandler = new Hono()
  .get(
    '/shuttle_jobs',
    getShuttleJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_jobs',
    postShuttleJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shuttle_jobs/:shuttle_job_id',
    getShuttleJobsShuttleJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shuttle_jobs/:shuttle_job_id',
    putShuttleJobsShuttleJobIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shuttle_jobs/:shuttle_job_id',
    deleteShuttleJobsShuttleJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/start',
    postShuttleJobsShuttleJobIdStartHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/stop',
    postShuttleJobsShuttleJobIdStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/prepare_migration',
    postShuttleJobsShuttleJobIdPrepareMigrationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
