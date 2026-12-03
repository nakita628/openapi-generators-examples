import { Hono } from 'hono'
import { getActionCreateDBSnapshotHandler, postActionCreateDBSnapshotHandler } from '../routes'

export const actionCreateDbSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateDBSnapshot',
    getActionCreateDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBSnapshot',
    postActionCreateDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
