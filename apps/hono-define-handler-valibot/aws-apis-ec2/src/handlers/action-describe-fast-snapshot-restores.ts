import { Hono } from 'hono'
import {
  getActionDescribeFastSnapshotRestoresHandler,
  postActionDescribeFastSnapshotRestoresHandler,
} from '../routes'

export const actionDescribeFastSnapshotRestoresHandler = new Hono()
  .get(
    '/#Action=DescribeFastSnapshotRestores',
    getActionDescribeFastSnapshotRestoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFastSnapshotRestores',
    postActionDescribeFastSnapshotRestoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
