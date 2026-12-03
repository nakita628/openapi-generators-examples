import { Hono } from 'hono'
import { getCopyJobsCopyJobIdHandler, getCopyJobsIndexHandler, putCopyJobsHandler } from '../routes'

export const copyJobsHandler = new Hono()
  .get(
    '/copy-jobs/:copyJobId',
    getCopyJobsCopyJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/copy-jobs/',
    getCopyJobsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/copy-jobs',
    putCopyJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
