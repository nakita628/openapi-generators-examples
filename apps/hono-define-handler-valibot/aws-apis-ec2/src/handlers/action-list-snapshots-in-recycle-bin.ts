import { Hono } from 'hono'
import {
  getActionListSnapshotsInRecycleBinHandler,
  postActionListSnapshotsInRecycleBinHandler,
} from '../routes'

export const actionListSnapshotsInRecycleBinHandler = new Hono()
  .get(
    '/#Action=ListSnapshotsInRecycleBin',
    getActionListSnapshotsInRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSnapshotsInRecycleBin',
    postActionListSnapshotsInRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
