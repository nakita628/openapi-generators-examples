import { Hono } from 'hono'
import {
  getActionDescribeStoreImageTasksHandler,
  postActionDescribeStoreImageTasksHandler,
} from '../routes'

export const actionDescribeStoreImageTasksHandler = new Hono()
  .get(
    '/#Action=DescribeStoreImageTasks',
    getActionDescribeStoreImageTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStoreImageTasks',
    postActionDescribeStoreImageTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
