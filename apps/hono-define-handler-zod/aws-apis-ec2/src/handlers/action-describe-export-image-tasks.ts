import { Hono } from 'hono'
import {
  getActionDescribeExportImageTasksHandler,
  postActionDescribeExportImageTasksHandler,
} from '../routes'

export const actionDescribeExportImageTasksHandler = new Hono()
  .get(
    '/#Action=DescribeExportImageTasks',
    getActionDescribeExportImageTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeExportImageTasks',
    postActionDescribeExportImageTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
