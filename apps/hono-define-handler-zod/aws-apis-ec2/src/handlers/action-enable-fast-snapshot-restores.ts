import { Hono } from 'hono'
import {
  getActionEnableFastSnapshotRestoresHandler,
  postActionEnableFastSnapshotRestoresHandler,
} from '../routes'

export const actionEnableFastSnapshotRestoresHandler = new Hono()
  .get(
    '/#Action=EnableFastSnapshotRestores',
    getActionEnableFastSnapshotRestoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableFastSnapshotRestores',
    postActionEnableFastSnapshotRestoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
