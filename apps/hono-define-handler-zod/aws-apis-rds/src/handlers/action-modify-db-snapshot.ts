import { Hono } from 'hono'
import { getActionModifyDBSnapshotHandler, postActionModifyDBSnapshotHandler } from '../routes'

export const actionModifyDbSnapshotHandler = new Hono()
  .get(
    '/#Action=ModifyDBSnapshot',
    getActionModifyDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBSnapshot',
    postActionModifyDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
