import { Hono } from 'hono'
import {
  getClusterHandler,
  getClusterTelemetryHandler,
  postClusterRecoverHandler,
  deleteClusterPeerPeerIdHandler,
} from '../routes'

export const clusterHandler = new Hono()
  .get(
    '/cluster',
    getClusterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster/telemetry',
    getClusterTelemetryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster/recover',
    postClusterRecoverHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cluster/peer/:peer_id',
    deleteClusterPeerPeerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
