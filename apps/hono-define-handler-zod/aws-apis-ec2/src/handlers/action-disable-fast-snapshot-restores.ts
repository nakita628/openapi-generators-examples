import { Hono } from 'hono'
import {
  getActionDisableFastSnapshotRestoresHandler,
  postActionDisableFastSnapshotRestoresHandler,
} from '../routes'

export const actionDisableFastSnapshotRestoresHandler = new Hono()
  .get(
    '/#Action=DisableFastSnapshotRestores',
    getActionDisableFastSnapshotRestoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableFastSnapshotRestores',
    postActionDisableFastSnapshotRestoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
