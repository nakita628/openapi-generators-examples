import { Hono } from 'hono'
import {
  getActionRestoreSnapshotFromRecycleBinHandler,
  postActionRestoreSnapshotFromRecycleBinHandler,
} from '../routes'

export const actionRestoreSnapshotFromRecycleBinHandler = new Hono()
  .get(
    '/#Action=RestoreSnapshotFromRecycleBin',
    getActionRestoreSnapshotFromRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreSnapshotFromRecycleBin',
    postActionRestoreSnapshotFromRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
