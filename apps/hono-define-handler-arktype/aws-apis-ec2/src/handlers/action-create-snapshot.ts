import { Hono } from 'hono'
import { getActionCreateSnapshotHandler, postActionCreateSnapshotHandler } from '../routes'

export const actionCreateSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateSnapshot',
    getActionCreateSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSnapshot',
    postActionCreateSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
