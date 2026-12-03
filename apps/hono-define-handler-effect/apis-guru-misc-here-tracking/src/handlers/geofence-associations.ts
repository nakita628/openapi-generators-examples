import { Hono } from 'hono'
import {
  getGeofenceAssociationsV2HealthHandler,
  getGeofenceAssociationsV2VersionHandler,
  getGeofenceAssociationsV2GeofenceIdDevicesHandler,
  putGeofenceAssociationsV2GeofenceIdTrackingIdHandler,
  deleteGeofenceAssociationsV2GeofenceIdTrackingIdHandler,
} from '../routes'

export const geofenceAssociationsHandler = new Hono()
  .get(
    '/geofence-associations/v2/health',
    getGeofenceAssociationsV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geofence-associations/v2/version',
    getGeofenceAssociationsV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geofence-associations/v2/:geofenceId/devices',
    getGeofenceAssociationsV2GeofenceIdDevicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    putGeofenceAssociationsV2GeofenceIdTrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    deleteGeofenceAssociationsV2GeofenceIdTrackingIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
