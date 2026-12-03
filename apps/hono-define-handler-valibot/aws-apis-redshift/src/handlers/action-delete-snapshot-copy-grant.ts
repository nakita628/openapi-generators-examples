import { Hono } from 'hono'
import {
  getActionDeleteSnapshotCopyGrantHandler,
  postActionDeleteSnapshotCopyGrantHandler,
} from '../routes'

export const actionDeleteSnapshotCopyGrantHandler = new Hono()
  .get(
    '/#Action=DeleteSnapshotCopyGrant',
    getActionDeleteSnapshotCopyGrantHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSnapshotCopyGrant',
    postActionDeleteSnapshotCopyGrantHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
