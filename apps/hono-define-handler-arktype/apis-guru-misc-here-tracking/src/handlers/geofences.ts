import { Hono } from 'hono'
import {
  getGeofencesV2Handler,
  postGeofencesV2Handler,
  deleteGeofencesV2Handler,
  getGeofencesV2HealthHandler,
  postGeofencesV2TrainingTestHandler,
  getGeofencesV2VersionHandler,
  getGeofencesV2GeofenceIdHandler,
  putGeofencesV2GeofenceIdHandler,
  deleteGeofencesV2GeofenceIdHandler,
  postGeofencesV2GeofenceIdPoiTrainingHandler,
} from '../routes'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    getGeofencesV2Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/geofences/v2',
    postGeofencesV2Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/geofences/v2',
    deleteGeofencesV2Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geofences/v2/health',
    getGeofencesV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/geofences/v2/trainingTest',
    postGeofencesV2TrainingTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geofences/v2/version',
    getGeofencesV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geofences/v2/:geofenceId',
    getGeofencesV2GeofenceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/geofences/v2/:geofenceId',
    putGeofencesV2GeofenceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/geofences/v2/:geofenceId',
    deleteGeofencesV2GeofenceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/geofences/v2/:geofenceId/poiTraining',
    postGeofencesV2GeofenceIdPoiTrainingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
