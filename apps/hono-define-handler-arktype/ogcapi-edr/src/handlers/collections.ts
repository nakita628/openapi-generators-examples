import { Hono } from 'hono'
import {
  getCollectionsHandler,
  getCollectionsCollectionIdHandler,
  getCollectionsCollectionIdPositionHandler,
  postCollectionsCollectionIdPositionHandler,
  getCollectionsCollectionIdRadiusHandler,
  postCollectionsCollectionIdRadiusHandler,
  getCollectionsCollectionIdAreaHandler,
  postCollectionsCollectionIdAreaHandler,
  getCollectionsCollectionIdCubeHandler,
  postCollectionsCollectionIdCubeHandler,
  getCollectionsCollectionIdTrajectoryHandler,
  postCollectionsCollectionIdTrajectoryHandler,
  getCollectionsCollectionIdCorridorHandler,
  postCollectionsCollectionIdCorridorHandler,
  getCollectionsCollectionIdItemsHandler,
  postCollectionsCollectionIdItemsHandler,
  getCollectionsCollectionIdItemsItemIdHandler,
  postCollectionsCollectionIdItemsItemIdHandler,
  getCollectionsCollectionIdInstancesHandler,
  getCollectionsCollectionIdInstancesInstanceIdPositionHandler,
  postCollectionsCollectionIdInstancesInstanceIdPositionHandler,
  getCollectionsCollectionIdInstancesInstanceIdRadiusHandler,
  postCollectionsCollectionIdInstancesInstanceIdRadiusHandler,
  getCollectionsCollectionIdInstancesInstanceIdAreaHandler,
  postCollectionsCollectionIdInstancesInstanceIdAreaHandler,
  getCollectionsCollectionIdInstancesInstanceIdCubeHandler,
  postCollectionsCollectionIdInstancesInstanceIdCubeHandler,
  getCollectionsCollectionIdInstancesInstanceIdTrajectoryHandler,
  postCollectionsCollectionIdInstancesInstanceIdTrajectoryHandler,
  getCollectionsCollectionIdInstancesInstanceIdCorridorHandler,
  postCollectionsCollectionIdInstancesInstanceIdCorridorHandler,
  getCollectionsCollectionIdLocationsHandler,
  postCollectionsCollectionIdLocationsHandler,
  getCollectionsCollectionIdLocationsLocationIdHandler,
  postCollectionsCollectionIdLocationsLocationIdHandler,
  getCollectionsCollectionIdInstancesInstanceIdLocationsHandler,
  postCollectionsCollectionIdInstancesInstanceIdLocationsHandler,
  getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler,
  postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    getCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId',
    getCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/position',
    getCollectionsCollectionIdPositionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/position',
    postCollectionsCollectionIdPositionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/radius',
    getCollectionsCollectionIdRadiusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/radius',
    postCollectionsCollectionIdRadiusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/area',
    getCollectionsCollectionIdAreaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/area',
    postCollectionsCollectionIdAreaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/cube',
    getCollectionsCollectionIdCubeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/cube',
    postCollectionsCollectionIdCubeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/trajectory',
    getCollectionsCollectionIdTrajectoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/trajectory',
    postCollectionsCollectionIdTrajectoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/corridor',
    getCollectionsCollectionIdCorridorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/corridor',
    postCollectionsCollectionIdCorridorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/items',
    getCollectionsCollectionIdItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/items',
    postCollectionsCollectionIdItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/items/:itemId',
    getCollectionsCollectionIdItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/items/:itemId',
    postCollectionsCollectionIdItemsItemIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances',
    getCollectionsCollectionIdInstancesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/position',
    getCollectionsCollectionIdInstancesInstanceIdPositionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/position',
    postCollectionsCollectionIdInstancesInstanceIdPositionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/radius',
    getCollectionsCollectionIdInstancesInstanceIdRadiusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/radius',
    postCollectionsCollectionIdInstancesInstanceIdRadiusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/area',
    getCollectionsCollectionIdInstancesInstanceIdAreaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/area',
    postCollectionsCollectionIdInstancesInstanceIdAreaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/cube',
    getCollectionsCollectionIdInstancesInstanceIdCubeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/cube',
    postCollectionsCollectionIdInstancesInstanceIdCubeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/trajectory',
    getCollectionsCollectionIdInstancesInstanceIdTrajectoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/trajectory',
    postCollectionsCollectionIdInstancesInstanceIdTrajectoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/corridor',
    getCollectionsCollectionIdInstancesInstanceIdCorridorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/corridor',
    postCollectionsCollectionIdInstancesInstanceIdCorridorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/locations',
    getCollectionsCollectionIdLocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/locations',
    postCollectionsCollectionIdLocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/locations/:locationId',
    getCollectionsCollectionIdLocationsLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/locations/:locationId',
    postCollectionsCollectionIdLocationsLocationIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/locations',
    getCollectionsCollectionIdInstancesInstanceIdLocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/locations',
    postCollectionsCollectionIdInstancesInstanceIdLocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionId/instances/:instanceId/locations/:locationId',
    getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionId/instances/:instanceId/locations/:locationId',
    postCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
