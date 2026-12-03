import { Hono } from 'hono'
import {
  getQueryJobsHandler,
  postQueryJobsHandler,
  getQueryJobsJobIdHandler,
  deleteQueryJobsJobIdHandler,
} from '../routes'

export const queryHandler = new Hono()
  .get(
    '/query/jobs',
    getQueryJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query/jobs',
    postQueryJobsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/jobs/:job-id',
    getQueryJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/query/jobs/:job-id',
    deleteQueryJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
