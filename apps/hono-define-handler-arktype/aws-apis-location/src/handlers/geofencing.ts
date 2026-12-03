import { Hono } from 'hono'
import {
  postGeofencingV0CollectionsCollectionNameDeleteGeofencesHandler,
  postGeofencingV0CollectionsCollectionNamePositionsHandler,
  postGeofencingV0CollectionsCollectionNamePutGeofencesHandler,
  postGeofencingV0CollectionsHandler,
  getGeofencingV0CollectionsCollectionNameHandler,
  deleteGeofencingV0CollectionsCollectionNameHandler,
  patchGeofencingV0CollectionsCollectionNameHandler,
  getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler,
  putGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler,
  postGeofencingV0ListCollectionsHandler,
  postGeofencingV0CollectionsCollectionNameListGeofencesHandler,
} from '../routes'

export const geofencingHandler = new Hono()
  .post(
    '/geofencing/v0/collections/:CollectionName/delete-geofences',
    postGeofencingV0CollectionsCollectionNameDeleteGeofencesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/geofencing/v0/collections/:CollectionName/positions',
    postGeofencingV0CollectionsCollectionNamePositionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/geofencing/v0/collections/:CollectionName/put-geofences',
    postGeofencingV0CollectionsCollectionNamePutGeofencesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/geofencing/v0/collections',
    postGeofencingV0CollectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geofencing/v0/collections/:CollectionName',
    getGeofencingV0CollectionsCollectionNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/geofencing/v0/collections/:CollectionName',
    deleteGeofencingV0CollectionsCollectionNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/geofencing/v0/collections/:CollectionName',
    patchGeofencingV0CollectionsCollectionNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geofencing/v0/collections/:CollectionName/geofences/:GeofenceId',
    getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/geofencing/v0/collections/:CollectionName/geofences/:GeofenceId',
    putGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/geofencing/v0/list-collections',
    postGeofencingV0ListCollectionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/geofencing/v0/collections/:CollectionName/list-geofences',
    postGeofencingV0CollectionsCollectionNameListGeofencesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
