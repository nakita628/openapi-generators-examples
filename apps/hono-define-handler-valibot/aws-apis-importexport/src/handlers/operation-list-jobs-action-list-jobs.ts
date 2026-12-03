import { Hono } from 'hono'
import {
  getOperationListJobsActionListJobsHandler,
  postOperationListJobsActionListJobsHandler,
} from '../routes'

export const operationListJobsActionListJobsHandler = new Hono()
  .get(
    '/#Operation=ListJobs&Action=ListJobs',
    getOperationListJobsActionListJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Operation=ListJobs&Action=ListJobs',
    postOperationListJobsActionListJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
