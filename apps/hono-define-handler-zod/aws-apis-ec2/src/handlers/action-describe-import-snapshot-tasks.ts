import { Hono } from 'hono'
import {
  getActionDescribeImportSnapshotTasksHandler,
  postActionDescribeImportSnapshotTasksHandler,
} from '../routes'

export const actionDescribeImportSnapshotTasksHandler = new Hono()
  .get(
    '/#Action=DescribeImportSnapshotTasks',
    getActionDescribeImportSnapshotTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeImportSnapshotTasks',
    postActionDescribeImportSnapshotTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
