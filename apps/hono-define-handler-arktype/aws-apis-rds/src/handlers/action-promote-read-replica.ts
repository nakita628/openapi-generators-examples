import { Hono } from 'hono'
import { getActionPromoteReadReplicaHandler, postActionPromoteReadReplicaHandler } from '../routes'

export const actionPromoteReadReplicaHandler = new Hono()
  .get(
    '/#Action=PromoteReadReplica',
    getActionPromoteReadReplicaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PromoteReadReplica',
    postActionPromoteReadReplicaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
