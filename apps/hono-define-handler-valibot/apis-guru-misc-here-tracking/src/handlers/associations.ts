import { Hono } from 'hono'
import {
  putAssociationsV3DevicesBatchUpdateHandler,
  postAssociationsV3DevicesTrackingIdBatchCreateHandler,
  postAssociationsV3DevicesTrackingIdBatchDeleteHandler,
  getAssociationsV3GeofencesGeofenceIdHandler,
  getAssociationsV3HealthHandler,
  getAssociationsV3RulesRuleIdHandler,
  getAssociationsV3SensorsSensorRuleIdHandler,
  getAssociationsV3VersionHandler,
  getAssociationsV3TrackingIdGeofencesHandler,
  putAssociationsV3TrackingIdGeofencesGeofenceIdHandler,
  deleteAssociationsV3TrackingIdGeofencesGeofenceIdHandler,
  getAssociationsV3TrackingIdRulesHandler,
  putAssociationsV3TrackingIdRulesRuleIdHandler,
  deleteAssociationsV3TrackingIdRulesRuleIdHandler,
  getAssociationsV3TrackingIdSensorsHandler,
  putAssociationsV3TrackingIdSensorsSensorRuleIdHandler,
  deleteAssociationsV3TrackingIdSensorsSensorRuleIdHandler,
} from '../routes'

export const associationsHandler = new Hono()
  .put(
    '/associations/v3/devices/batchUpdate',
    putAssociationsV3DevicesBatchUpdateHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/associations/v3/devices/:trackingId/batchCreate',
    postAssociationsV3DevicesTrackingIdBatchCreateHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/associations/v3/devices/:trackingId/batchDelete',
    postAssociationsV3DevicesTrackingIdBatchDeleteHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/associations/v3/geofences/:geofenceId',
    getAssociationsV3GeofencesGeofenceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associations/v3/health',
    getAssociationsV3HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associations/v3/rules/:ruleId',
    getAssociationsV3RulesRuleIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associations/v3/sensors/:sensorRuleId',
    getAssociationsV3SensorsSensorRuleIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associations/v3/version',
    getAssociationsV3VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associations/v3/:trackingId/geofences',
    getAssociationsV3TrackingIdGeofencesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/associations/v3/:trackingId/geofences/:geofenceId',
    putAssociationsV3TrackingIdGeofencesGeofenceIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/associations/v3/:trackingId/geofences/:geofenceId',
    deleteAssociationsV3TrackingIdGeofencesGeofenceIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/associations/v3/:trackingId/rules',
    getAssociationsV3TrackingIdRulesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/associations/v3/:trackingId/rules/:ruleId',
    putAssociationsV3TrackingIdRulesRuleIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/associations/v3/:trackingId/rules/:ruleId',
    deleteAssociationsV3TrackingIdRulesRuleIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associations/v3/:trackingId/sensors',
    getAssociationsV3TrackingIdSensorsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/associations/v3/:trackingId/sensors/:sensorRuleId',
    putAssociationsV3TrackingIdSensorsSensorRuleIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/associations/v3/:trackingId/sensors/:sensorRuleId',
    deleteAssociationsV3TrackingIdSensorsSensorRuleIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
