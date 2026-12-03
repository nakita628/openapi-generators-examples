import { Hono } from 'hono'
import { getActionDeleteDBSnapshotHandler, postActionDeleteDBSnapshotHandler } from '../routes'

export const actionDeleteDbSnapshotHandler = new Hono()
  .get(
    '/#Action=DeleteDBSnapshot',
    getActionDeleteDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBSnapshot',
    postActionDeleteDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
