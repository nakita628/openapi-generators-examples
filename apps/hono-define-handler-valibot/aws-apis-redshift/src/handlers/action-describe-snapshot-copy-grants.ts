import { Hono } from 'hono'
import {
  getActionDescribeSnapshotCopyGrantsHandler,
  postActionDescribeSnapshotCopyGrantsHandler,
} from '../routes'

export const actionDescribeSnapshotCopyGrantsHandler = new Hono()
  .get(
    '/#Action=DescribeSnapshotCopyGrants',
    getActionDescribeSnapshotCopyGrantsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSnapshotCopyGrants',
    postActionDescribeSnapshotCopyGrantsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
