import { Hono } from 'hono'
import {
  getOperationCreateJobActionCreateJobHandler,
  postOperationCreateJobActionCreateJobHandler,
} from '../routes'

export const operationCreateJobActionCreateJobHandler = new Hono()
  .get(
    '/#Operation=CreateJob&Action=CreateJob',
    getOperationCreateJobActionCreateJobHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Operation=CreateJob&Action=CreateJob',
    postOperationCreateJobActionCreateJobHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
