import { Hono } from 'hono'
import {
  getProjectNameZonesZonePoolsHandler,
  postProjectNameZonesZonePoolsHandler,
  getProjectNameZonesZonePoolsPoolNameHandler,
  postProjectNameZonesZonePoolsPoolNameHandler,
  getProjectNameZonesZonePoolsPoolNameReplicasHandler,
  getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler,
  postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler,
  postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartHandler,
  postProjectNameZonesZonePoolsPoolNameResizeHandler,
  postProjectNameZonesZonePoolsPoolNameUpdateTemplateHandler,
} from '../routes'

export const projectNameHandler = new Hono()
  .get(
    '/:projectName/zones/:zone/pools',
    getProjectNameZonesZonePoolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:projectName/zones/:zone/pools',
    postProjectNameZonesZonePoolsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName',
    getProjectNameZonesZonePoolsPoolNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName',
    postProjectNameZonesZonePoolsPoolNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas',
    getProjectNameZonesZonePoolsPoolNameReplicasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName/restart',
    postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/resize',
    postProjectNameZonesZonePoolsPoolNameResizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/updateTemplate',
    postProjectNameZonesZonePoolsPoolNameUpdateTemplateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
