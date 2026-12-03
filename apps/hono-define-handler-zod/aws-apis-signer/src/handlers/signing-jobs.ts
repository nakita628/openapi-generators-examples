import { Hono } from 'hono'
import {
  getSigningJobsJobIdHandler,
  getSigningJobsHandler,
  postSigningJobsHandler,
  putSigningJobsJobIdRevokeHandler,
} from '../routes'

export const signingJobsHandler = new Hono()
  .get(
    '/signing-jobs/:jobId',
    getSigningJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signing-jobs',
    getSigningJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signing-jobs',
    postSigningJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/signing-jobs/:jobId/revoke',
    putSigningJobsJobIdRevokeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
