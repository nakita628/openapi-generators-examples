import { Hono } from 'hono'
import {
  getActionCreateSnapshotCopyGrantHandler,
  postActionCreateSnapshotCopyGrantHandler,
} from '../routes'

export const actionCreateSnapshotCopyGrantHandler = new Hono()
  .get(
    '/#Action=CreateSnapshotCopyGrant',
    getActionCreateSnapshotCopyGrantHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSnapshotCopyGrant',
    postActionCreateSnapshotCopyGrantHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
