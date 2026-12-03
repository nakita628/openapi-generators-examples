import { Elysia, t } from 'elysia'
import { GeofenceAssociationsModel } from './model'

export const geofenceAssociations = new Elysia()
  .get('/geofence-associations/v2/health', () => { throw new Error('Not implemented') }, {
    response: {
      200: GeofenceAssociationsModel.getGeofenceAssociationsV2HealthResponse200,
      500: t.Void(),
    },
    detail: {
      tags: ['Geofence Associations'],
      summary: 'Gets service health',
      operationId: 'getGeofenceAssociationsV2Health',
    },
  })
  .get('/geofence-associations/v2/version', () => { throw new Error('Not implemented') }, {
    response: {
      200: GeofenceAssociationsModel.getGeofenceAssociationsV2VersionResponse200,
      500: t.Void(),
    },
    detail: {
      tags: ['Geofence Associations'],
      summary: 'Gets service version',
      operationId: 'getGeofenceAssociationsV2Version',
    },
  })
  .get('/geofence-associations/v2/:geofenceId/devices', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesParams,
    query: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesQuery,
    headers: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesHeaders,
    response: {
      200: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesResponse200,
      400: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesResponse400,
      401: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesResponse401,
      403: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesResponse403,
      404: GeofenceAssociationsModel.getGeofenceAssociationsV2ByGeofenceIdDevicesResponse404,
    },
    detail: {
      tags: ['Geofence Associations'],
      summary: 'Gets all devices associated with a geofence',
      description: 'Returns all devices associated with the geofence `geofenceId`.\n',
      operationId: 'getGeofenceAssociationsV2ByGeofenceIdDevices',
      security: [{ Bearer: [] }],
    },
  })
  .put('/geofence-associations/v2/:geofenceId/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GeofenceAssociationsModel.putGeofenceAssociationsV2ByGeofenceIdByTrackingIdParams,
    query: GeofenceAssociationsModel.putGeofenceAssociationsV2ByGeofenceIdByTrackingIdQuery,
    headers: GeofenceAssociationsModel.putGeofenceAssociationsV2ByGeofenceIdByTrackingIdHeaders,
    response: {
      200: t.Void(),
      201: t.Void(),
      400: GeofenceAssociationsModel.putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse400,
      401: GeofenceAssociationsModel.putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse401,
      403: GeofenceAssociationsModel.putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse403,
      404: GeofenceAssociationsModel.putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse404,
    },
    detail: {
      tags: ['Geofence Associations'],
      summary: 'Associates a device with a geofence',
      description:
        'Associates the device with `trackingId` to the geofence with `geofenceId`. \nWhenever the device enters or exits the associated geofence, an event is generated.\n',
      operationId: 'putGeofenceAssociationsV2ByGeofenceIdByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/geofence-associations/v2/:geofenceId/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GeofenceAssociationsModel.deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdParams,
    query: GeofenceAssociationsModel.deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdQuery,
    headers: GeofenceAssociationsModel.deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdHeaders,
    response: {
      204: t.Void(),
      400: GeofenceAssociationsModel.deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse400,
      401: GeofenceAssociationsModel.deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse401,
      403: GeofenceAssociationsModel.deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse403,
      404: GeofenceAssociationsModel.deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse404,
    },
    detail: {
      tags: ['Geofence Associations'],
      summary: 'Disassociates a device and a geofence',
      description:
        'Deletes an association between the geofence `geofenceId` and the device `trackingId`.\n',
      operationId: 'deleteGeofenceAssociationsV2ByGeofenceIdByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
