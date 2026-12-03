import { Hono } from 'hono'
import {
  getRestoreJobsRestoreJobIdHandler,
  getRestoreJobsIndexHandler,
  putRestoreJobsHandler,
} from '../routes'

export const restoreJobsHandler = new Hono()
  .get(
    '/restore-jobs/:restoreJobId',
    getRestoreJobsRestoreJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restore-jobs/',
    getRestoreJobsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/restore-jobs',
    putRestoreJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
