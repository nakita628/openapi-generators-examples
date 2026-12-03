import { Hono } from 'hono'
import {
  postMetadataV2DevicesBatchHandler,
  getMetadataV2DevicesTrackingIdHandler,
  putMetadataV2DevicesTrackingIdHandler,
  deleteMetadataV2DevicesTrackingIdHandler,
  postMetadataV2GeofencesBatchHandler,
  getMetadataV2GeofencesGeofenceIdHandler,
  putMetadataV2GeofencesGeofenceIdHandler,
  deleteMetadataV2GeofencesGeofenceIdHandler,
  getMetadataV2HealthHandler,
  postMetadataV2SensorRulesBatchHandler,
  getMetadataV2SensorRulesSensorRuleIdHandler,
  putMetadataV2SensorRulesSensorRuleIdHandler,
  deleteMetadataV2SensorRulesSensorRuleIdHandler,
  getMetadataV2VersionHandler,
} from '../routes'

export const metadataHandler = new Hono()
  .post(
    '/metadata/v2/devices/batch',
    postMetadataV2DevicesBatchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/v2/devices/:trackingId',
    getMetadataV2DevicesTrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/metadata/v2/devices/:trackingId',
    putMetadataV2DevicesTrackingIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata/v2/devices/:trackingId',
    deleteMetadataV2DevicesTrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata/v2/geofences/batch',
    postMetadataV2GeofencesBatchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/v2/geofences/:geofenceId',
    getMetadataV2GeofencesGeofenceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/metadata/v2/geofences/:geofenceId',
    putMetadataV2GeofencesGeofenceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata/v2/geofences/:geofenceId',
    deleteMetadataV2GeofencesGeofenceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/v2/health',
    getMetadataV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata/v2/sensorRules/batch',
    postMetadataV2SensorRulesBatchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/v2/sensorRules/:sensorRuleId',
    getMetadataV2SensorRulesSensorRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/metadata/v2/sensorRules/:sensorRuleId',
    putMetadataV2SensorRulesSensorRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata/v2/sensorRules/:sensorRuleId',
    deleteMetadataV2SensorRulesSensorRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/v2/version',
    getMetadataV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
