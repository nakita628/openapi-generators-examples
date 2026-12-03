import { Hono } from 'hono'
import { getActionImportSnapshotHandler, postActionImportSnapshotHandler } from '../routes'

export const actionImportSnapshotHandler = new Hono()
  .get(
    '/#Action=ImportSnapshot',
    getActionImportSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ImportSnapshot',
    postActionImportSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
