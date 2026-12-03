import { Hono } from 'hono'
import {
  getActionDescribeDBClusterSnapshotAttributesHandler,
  postActionDescribeDBClusterSnapshotAttributesHandler,
} from '../routes'

export const actionDescribeDbClusterSnapshotAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeDBClusterSnapshotAttributes',
    getActionDescribeDBClusterSnapshotAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBClusterSnapshotAttributes',
    postActionDescribeDBClusterSnapshotAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
