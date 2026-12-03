import { Hono } from 'hono'
import {
  getActionRevokeSnapshotAccessHandler,
  postActionRevokeSnapshotAccessHandler,
} from '../routes'

export const actionRevokeSnapshotAccessHandler = new Hono()
  .get(
    '/#Action=RevokeSnapshotAccess',
    getActionRevokeSnapshotAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeSnapshotAccess',
    postActionRevokeSnapshotAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
