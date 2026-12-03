import { Hono } from 'hono'
import { getActionDeleteSnapshotHandler, postActionDeleteSnapshotHandler } from '../routes'

export const actionDeleteSnapshotHandler = new Hono()
  .get(
    '/#Action=DeleteSnapshot',
    getActionDeleteSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSnapshot',
    postActionDeleteSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
