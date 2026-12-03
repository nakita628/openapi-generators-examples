import { Hono } from 'hono'
import {
  getActionDescribeSnapshotTierStatusHandler,
  postActionDescribeSnapshotTierStatusHandler,
} from '../routes'

export const actionDescribeSnapshotTierStatusHandler = new Hono()
  .get(
    '/#Action=DescribeSnapshotTierStatus',
    getActionDescribeSnapshotTierStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSnapshotTierStatus',
    postActionDescribeSnapshotTierStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
