import { Hono } from 'hono'
import {
  getActionDescribeExportTasksHandler,
  postActionDescribeExportTasksHandler,
} from '../routes'

export const actionDescribeExportTasksHandler = new Hono()
  .get(
    '/#Action=DescribeExportTasks',
    getActionDescribeExportTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeExportTasks',
    postActionDescribeExportTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
