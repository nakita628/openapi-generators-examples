import { Hono } from 'hono'
import { getActionDescribeSnapshotsHandler, postActionDescribeSnapshotsHandler } from '../routes'

export const actionDescribeSnapshotsHandler = new Hono()
  .get(
    '/#Action=DescribeSnapshots',
    getActionDescribeSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSnapshots',
    postActionDescribeSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
