import { Hono } from 'hono'
import {
  getActionModifyDBClusterSnapshotAttributeHandler,
  postActionModifyDBClusterSnapshotAttributeHandler,
} from '../routes'

export const actionModifyDbClusterSnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyDBClusterSnapshotAttribute',
    getActionModifyDBClusterSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBClusterSnapshotAttribute',
    postActionModifyDBClusterSnapshotAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
