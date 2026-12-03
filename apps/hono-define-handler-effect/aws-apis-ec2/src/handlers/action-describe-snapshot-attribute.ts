import { Hono } from 'hono'
import {
  getActionDescribeSnapshotAttributeHandler,
  postActionDescribeSnapshotAttributeHandler,
} from '../routes'

export const actionDescribeSnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeSnapshotAttribute',
    getActionDescribeSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSnapshotAttribute',
    postActionDescribeSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
