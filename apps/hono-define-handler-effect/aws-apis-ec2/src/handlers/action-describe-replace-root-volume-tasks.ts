import { Hono } from 'hono'
import {
  getActionDescribeReplaceRootVolumeTasksHandler,
  postActionDescribeReplaceRootVolumeTasksHandler,
} from '../routes'

export const actionDescribeReplaceRootVolumeTasksHandler = new Hono()
  .get(
    '/#Action=DescribeReplaceRootVolumeTasks',
    getActionDescribeReplaceRootVolumeTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeReplaceRootVolumeTasks',
    postActionDescribeReplaceRootVolumeTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
