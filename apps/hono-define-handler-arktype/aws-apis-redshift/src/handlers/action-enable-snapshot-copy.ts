import { Hono } from 'hono'
import { getActionEnableSnapshotCopyHandler, postActionEnableSnapshotCopyHandler } from '../routes'

export const actionEnableSnapshotCopyHandler = new Hono()
  .get(
    '/#Action=EnableSnapshotCopy',
    getActionEnableSnapshotCopyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableSnapshotCopy',
    postActionEnableSnapshotCopyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
