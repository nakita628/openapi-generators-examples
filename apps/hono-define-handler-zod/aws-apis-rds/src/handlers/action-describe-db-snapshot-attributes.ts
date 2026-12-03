import { Hono } from 'hono'
import {
  getActionDescribeDBSnapshotAttributesHandler,
  postActionDescribeDBSnapshotAttributesHandler,
} from '../routes'

export const actionDescribeDbSnapshotAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeDBSnapshotAttributes',
    getActionDescribeDBSnapshotAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBSnapshotAttributes',
    postActionDescribeDBSnapshotAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
