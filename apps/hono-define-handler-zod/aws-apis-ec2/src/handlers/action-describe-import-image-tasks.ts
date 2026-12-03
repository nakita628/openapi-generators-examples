import { Hono } from 'hono'
import {
  getActionDescribeImportImageTasksHandler,
  postActionDescribeImportImageTasksHandler,
} from '../routes'

export const actionDescribeImportImageTasksHandler = new Hono()
  .get(
    '/#Action=DescribeImportImageTasks',
    getActionDescribeImportImageTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeImportImageTasks',
    postActionDescribeImportImageTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
