import { Hono } from 'hono'
import {
  getActionModifyDBSnapshotAttributeHandler,
  postActionModifyDBSnapshotAttributeHandler,
} from '../routes'

export const actionModifyDbSnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyDBSnapshotAttribute',
    getActionModifyDBSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBSnapshotAttribute',
    postActionModifyDBSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
