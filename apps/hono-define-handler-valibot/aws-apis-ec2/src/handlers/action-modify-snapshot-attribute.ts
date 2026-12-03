import { Hono } from 'hono'
import {
  getActionModifySnapshotAttributeHandler,
  postActionModifySnapshotAttributeHandler,
} from '../routes'

export const actionModifySnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotAttribute',
    getActionModifySnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifySnapshotAttribute',
    postActionModifySnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
