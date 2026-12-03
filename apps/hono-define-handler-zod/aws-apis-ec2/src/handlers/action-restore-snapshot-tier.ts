import { Hono } from 'hono'
import {
  getActionRestoreSnapshotTierHandler,
  postActionRestoreSnapshotTierHandler,
} from '../routes'

export const actionRestoreSnapshotTierHandler = new Hono()
  .get(
    '/#Action=RestoreSnapshotTier',
    getActionRestoreSnapshotTierHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreSnapshotTier',
    postActionRestoreSnapshotTierHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
