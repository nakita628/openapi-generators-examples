import { Elysia, t } from 'elysia'
import { DeviceAssociationsModel } from './model'

export const deviceAssociations = new Elysia()
  .get('/device-associations/v2/health', () => { throw new Error('Not implemented') }, {
    response: {
      200: DeviceAssociationsModel.getDeviceAssociationsV2HealthResponse200,
      500: t.Void(),
    },
    detail: {
      tags: ['Device Associations'],
      summary: 'Gets service health',
      operationId: 'getDeviceAssociationsV2Health',
    },
  })
  .get('/device-associations/v2/version', () => { throw new Error('Not implemented') }, {
    response: {
      200: DeviceAssociationsModel.getDeviceAssociationsV2VersionResponse200,
      500: t.Void(),
    },
    detail: {
      tags: ['Device Associations'],
      summary: 'Gets service version',
      operationId: 'getDeviceAssociationsV2Version',
    },
  })
  .get('/device-associations/v2/:trackingId/geofences', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesParams,
    query: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesQuery,
    headers: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesHeaders,
    response: {
      200: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesResponse200,
      400: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesResponse400,
      401: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesResponse401,
      403: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesResponse403,
      404: DeviceAssociationsModel.getDeviceAssociationsV2ByTrackingIdGeofencesResponse404,
    },
    detail: {
      tags: ['Device Associations'],
      summary: 'Gets geofences associated with a device',
      description: 'Gets all geofences associated with the device with `trackingId`.',
      operationId: 'getDeviceAssociationsV2ByTrackingIdGeofences',
      security: [{ Bearer: [] }],
    },
  })
