import { Hono } from 'hono'
import {
  getActionSwitchoverReadReplicaHandler,
  postActionSwitchoverReadReplicaHandler,
} from '../routes'

export const actionSwitchoverReadReplicaHandler = new Hono()
  .get(
    '/#Action=SwitchoverReadReplica',
    getActionSwitchoverReadReplicaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SwitchoverReadReplica',
    postActionSwitchoverReadReplicaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
