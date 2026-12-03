import { Hono } from 'hono'
import {
  getActionPromoteReadReplicaDBClusterHandler,
  postActionPromoteReadReplicaDBClusterHandler,
} from '../routes'

export const actionPromoteReadReplicaDbClusterHandler = new Hono()
  .get(
    '/#Action=PromoteReadReplicaDBCluster',
    getActionPromoteReadReplicaDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PromoteReadReplicaDBCluster',
    postActionPromoteReadReplicaDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
