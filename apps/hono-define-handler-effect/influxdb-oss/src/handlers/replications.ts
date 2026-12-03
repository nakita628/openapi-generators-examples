import { Hono } from 'hono'
import {
  getReplicationsHandler,
  postReplicationsHandler,
  getReplicationsReplicationIDHandler,
  deleteReplicationsReplicationIDHandler,
  patchReplicationsReplicationIDHandler,
  postReplicationsReplicationIDValidateHandler,
} from '../routes'

export const replicationsHandler = new Hono()
  .get(
    '/replications',
    getReplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/replications',
    postReplicationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/replications/:replicationID',
    getReplicationsReplicationIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/replications/:replicationID',
    deleteReplicationsReplicationIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/replications/:replicationID',
    patchReplicationsReplicationIDHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/replications/:replicationID/validate',
    postReplicationsReplicationIDValidateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
