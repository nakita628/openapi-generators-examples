import { Hono } from 'hono'
import {
  getActionModifySnapshotCopyRetentionPeriodHandler,
  postActionModifySnapshotCopyRetentionPeriodHandler,
} from '../routes'

export const actionModifySnapshotCopyRetentionPeriodHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    getActionModifySnapshotCopyRetentionPeriodHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    postActionModifySnapshotCopyRetentionPeriodHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
