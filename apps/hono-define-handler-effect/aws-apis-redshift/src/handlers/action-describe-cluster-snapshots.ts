import { Hono } from 'hono'
import {
  getActionDescribeClusterSnapshotsHandler,
  postActionDescribeClusterSnapshotsHandler,
} from '../routes'

export const actionDescribeClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterSnapshots',
    getActionDescribeClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterSnapshots',
    postActionDescribeClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
