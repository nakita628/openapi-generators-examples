import { Hono } from 'hono'
import {
  getActionDescribeDBClusterSnapshotsHandler,
  postActionDescribeDBClusterSnapshotsHandler,
} from '../routes'

export const actionDescribeDbClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterSnapshots',
    getActionDescribeDBClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusterSnapshots',
    postActionDescribeDBClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
