import { Hono } from 'hono'
import { getActionModifySnapshotTierHandler, postActionModifySnapshotTierHandler } from '../routes'

export const actionModifySnapshotTierHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotTier',
    getActionModifySnapshotTierHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifySnapshotTier',
    postActionModifySnapshotTierHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
