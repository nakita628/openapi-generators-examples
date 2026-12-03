import { Hono } from 'hono'
import {
  getActionDisableSnapshotCopyHandler,
  postActionDisableSnapshotCopyHandler,
} from '../routes'

export const actionDisableSnapshotCopyHandler = new Hono()
  .get(
    '/#Action=DisableSnapshotCopy',
    getActionDisableSnapshotCopyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableSnapshotCopy',
    postActionDisableSnapshotCopyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
