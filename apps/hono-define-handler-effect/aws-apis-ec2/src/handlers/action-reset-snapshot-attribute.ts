import { Hono } from 'hono'
import {
  getActionResetSnapshotAttributeHandler,
  postActionResetSnapshotAttributeHandler,
} from '../routes'

export const actionResetSnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ResetSnapshotAttribute',
    getActionResetSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetSnapshotAttribute',
    postActionResetSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
