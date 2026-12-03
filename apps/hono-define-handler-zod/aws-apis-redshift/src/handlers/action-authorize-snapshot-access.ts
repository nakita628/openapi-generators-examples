import { Hono } from 'hono'
import {
  getActionAuthorizeSnapshotAccessHandler,
  postActionAuthorizeSnapshotAccessHandler,
} from '../routes'

export const actionAuthorizeSnapshotAccessHandler = new Hono()
  .get(
    '/#Action=AuthorizeSnapshotAccess',
    getActionAuthorizeSnapshotAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeSnapshotAccess',
    postActionAuthorizeSnapshotAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
