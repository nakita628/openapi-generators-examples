import { Elysia, t } from 'elysia'
import { MetadataModel } from './model'

export const metadata = new Elysia()
  .post('/metadata/v2/devices/batch', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.postMetadataV2DevicesBatchQuery,
    headers: MetadataModel.postMetadataV2DevicesBatchHeaders,
    body: MetadataModel.postMetadataV2DevicesBatchBody,
    response: {
      200: MetadataModel.postMetadataV2DevicesBatchResponse200,
      400: MetadataModel.postMetadataV2DevicesBatchResponse400,
      401: MetadataModel.postMetadataV2DevicesBatchResponse401,
      403: MetadataModel.postMetadataV2DevicesBatchResponse403,
      404: MetadataModel.postMetadataV2DevicesBatchResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets a batch of metadata of multiple devices or shipments',
      description:
        'Gets a batch of metadata of multiple devices or shipments. The device or shipment IDs are specified in the request body.',
      operationId: 'postMetadataV2DevicesBatch',
      security: [{ Bearer: [] }],
    },
  })
  .get('/metadata/v2/devices/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.getMetadataV2DevicesByTrackingIdParams,
    query: MetadataModel.getMetadataV2DevicesByTrackingIdQuery,
    headers: MetadataModel.getMetadataV2DevicesByTrackingIdHeaders,
    response: {
      200: MetadataModel.getMetadataV2DevicesByTrackingIdResponse200,
      400: MetadataModel.getMetadataV2DevicesByTrackingIdResponse400,
      401: MetadataModel.getMetadataV2DevicesByTrackingIdResponse401,
      403: MetadataModel.getMetadataV2DevicesByTrackingIdResponse403,
      404: MetadataModel.getMetadataV2DevicesByTrackingIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets metadata of a device or a shipment',
      description:
        'Gets metadata of a device or a shipment identified by the `trackingId` or the `shipmentId`.',
      operationId: 'getMetadataV2DevicesByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/metadata/v2/devices/:trackingId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.putMetadataV2DevicesByTrackingIdParams,
    query: MetadataModel.putMetadataV2DevicesByTrackingIdQuery,
    headers: MetadataModel.putMetadataV2DevicesByTrackingIdHeaders,
    body: MetadataModel.putMetadataV2DevicesByTrackingIdBody,
    response: {
      200: MetadataModel.putMetadataV2DevicesByTrackingIdResponse200,
      400: MetadataModel.putMetadataV2DevicesByTrackingIdResponse400,
      401: MetadataModel.putMetadataV2DevicesByTrackingIdResponse401,
      403: MetadataModel.putMetadataV2DevicesByTrackingIdResponse403,
      404: MetadataModel.putMetadataV2DevicesByTrackingIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Creates or updates metadata of a device or a shipment',
      description:
        "Updates the metadata object of the device or a shipment identified by the `trackingId` or the `shipmentId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
      operationId: 'putMetadataV2DevicesByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/metadata/v2/devices/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.deleteMetadataV2DevicesByTrackingIdParams,
    query: MetadataModel.deleteMetadataV2DevicesByTrackingIdQuery,
    headers: MetadataModel.deleteMetadataV2DevicesByTrackingIdHeaders,
    response: {
      204: t.Void(),
      400: MetadataModel.deleteMetadataV2DevicesByTrackingIdResponse400,
      401: MetadataModel.deleteMetadataV2DevicesByTrackingIdResponse401,
      403: MetadataModel.deleteMetadataV2DevicesByTrackingIdResponse403,
      404: MetadataModel.deleteMetadataV2DevicesByTrackingIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Deletes all metadata of a device or a shipment',
      description:
        'Deletes all the metadata of the device or a shipment identified by the `trackingId` or the `shipmentId`.\n',
      operationId: 'deleteMetadataV2DevicesByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .post('/metadata/v2/geofences/batch', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.postMetadataV2GeofencesBatchQuery,
    headers: MetadataModel.postMetadataV2GeofencesBatchHeaders,
    body: MetadataModel.postMetadataV2GeofencesBatchBody,
    response: {
      200: MetadataModel.postMetadataV2GeofencesBatchResponse200,
      400: MetadataModel.postMetadataV2GeofencesBatchResponse400,
      401: MetadataModel.postMetadataV2GeofencesBatchResponse401,
      403: MetadataModel.postMetadataV2GeofencesBatchResponse403,
      404: MetadataModel.postMetadataV2GeofencesBatchResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets a batch of metadata of multiple geofences',
      description:
        'Gets a batch of metadata of multiple geofences. The geofences IDs are specified in the request body.',
      operationId: 'postMetadataV2GeofencesBatch',
      security: [{ Bearer: [] }],
    },
  })
  .get('/metadata/v2/geofences/:geofenceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.getMetadataV2GeofencesByGeofenceIdParams,
    headers: MetadataModel.getMetadataV2GeofencesByGeofenceIdHeaders,
    response: {
      200: MetadataModel.getMetadataV2GeofencesByGeofenceIdResponse200,
      400: MetadataModel.getMetadataV2GeofencesByGeofenceIdResponse400,
      401: MetadataModel.getMetadataV2GeofencesByGeofenceIdResponse401,
      403: MetadataModel.getMetadataV2GeofencesByGeofenceIdResponse403,
      404: MetadataModel.getMetadataV2GeofencesByGeofenceIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets metadata of a geofence',
      description: 'Gets metadata of the geofence identified by the `geofenceId`.',
      operationId: 'getMetadataV2GeofencesByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/metadata/v2/geofences/:geofenceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.putMetadataV2GeofencesByGeofenceIdParams,
    headers: MetadataModel.putMetadataV2GeofencesByGeofenceIdHeaders,
    body: MetadataModel.putMetadataV2GeofencesByGeofenceIdBody,
    response: {
      200: MetadataModel.putMetadataV2GeofencesByGeofenceIdResponse200,
      400: MetadataModel.putMetadataV2GeofencesByGeofenceIdResponse400,
      401: MetadataModel.putMetadataV2GeofencesByGeofenceIdResponse401,
      403: MetadataModel.putMetadataV2GeofencesByGeofenceIdResponse403,
      404: MetadataModel.putMetadataV2GeofencesByGeofenceIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Creates or updates metadata of a geofence',
      description:
        "Updates the metadata object of the geofence identified by the `geofenceId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
      operationId: 'putMetadataV2GeofencesByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/metadata/v2/geofences/:geofenceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.deleteMetadataV2GeofencesByGeofenceIdParams,
    headers: MetadataModel.deleteMetadataV2GeofencesByGeofenceIdHeaders,
    response: {
      204: t.Void(),
      400: MetadataModel.deleteMetadataV2GeofencesByGeofenceIdResponse400,
      401: MetadataModel.deleteMetadataV2GeofencesByGeofenceIdResponse401,
      403: MetadataModel.deleteMetadataV2GeofencesByGeofenceIdResponse403,
      404: MetadataModel.deleteMetadataV2GeofencesByGeofenceIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Deletes all metadata of a geofence',
      description: 'Deletes all the metadata of the geofence identified by the `geofenceId`.\n',
      operationId: 'deleteMetadataV2GeofencesByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/metadata/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: MetadataModel.getMetadataV2HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets service health',
      operationId: 'getMetadataV2Health',
    },
  })
  .post('/metadata/v2/sensorRules/batch', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.postMetadataV2SensorRulesBatchQuery,
    headers: MetadataModel.postMetadataV2SensorRulesBatchHeaders,
    body: MetadataModel.postMetadataV2SensorRulesBatchBody,
    response: {
      200: MetadataModel.postMetadataV2SensorRulesBatchResponse200,
      400: MetadataModel.postMetadataV2SensorRulesBatchResponse400,
      401: MetadataModel.postMetadataV2SensorRulesBatchResponse401,
      403: MetadataModel.postMetadataV2SensorRulesBatchResponse403,
      404: MetadataModel.postMetadataV2SensorRulesBatchResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets a batch of metadata for multiple sensor rules',
      description:
        'Gets a batch of metadata of multiple sensor rules. The sensor rules IDs are specified in the request body.',
      operationId: 'postMetadataV2SensorRulesBatch',
      security: [{ Bearer: [] }],
    },
  })
  .get('/metadata/v2/sensorRules/:sensorRuleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.getMetadataV2SensorRulesBySensorRuleIdParams,
    headers: MetadataModel.getMetadataV2SensorRulesBySensorRuleIdHeaders,
    response: {
      200: MetadataModel.getMetadataV2SensorRulesBySensorRuleIdResponse200,
      400: MetadataModel.getMetadataV2SensorRulesBySensorRuleIdResponse400,
      401: MetadataModel.getMetadataV2SensorRulesBySensorRuleIdResponse401,
      403: MetadataModel.getMetadataV2SensorRulesBySensorRuleIdResponse403,
      404: MetadataModel.getMetadataV2SensorRulesBySensorRuleIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets metadata of a sensor rule',
      description: 'Gets metadata of the sensor rule identified by the `sensorRuleId`.',
      operationId: 'getMetadataV2SensorRulesBySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/metadata/v2/sensorRules/:sensorRuleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdParams,
    headers: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdHeaders,
    body: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdBody,
    response: {
      200: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdResponse200,
      400: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdResponse400,
      401: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdResponse401,
      403: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdResponse403,
      404: MetadataModel.putMetadataV2SensorRulesBySensorRuleIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Creates or updates metadata of a sensor rule',
      description:
        "Updates the metadata object of the sensor rule identified by the `sensorRuleId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
      operationId: 'putMetadataV2SensorRulesBySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/metadata/v2/sensorRules/:sensorRuleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.deleteMetadataV2SensorRulesBySensorRuleIdParams,
    headers: MetadataModel.deleteMetadataV2SensorRulesBySensorRuleIdHeaders,
    response: {
      204: t.Void(),
      400: MetadataModel.deleteMetadataV2SensorRulesBySensorRuleIdResponse400,
      401: MetadataModel.deleteMetadataV2SensorRulesBySensorRuleIdResponse401,
      403: MetadataModel.deleteMetadataV2SensorRulesBySensorRuleIdResponse403,
      404: MetadataModel.deleteMetadataV2SensorRulesBySensorRuleIdResponse404,
    },
    detail: {
      tags: ['Metadata'],
      summary: 'Deletes all metadata of a sensor rule',
      description: 'Delete all the metadata of the sensor rule identified by the `sensorRuleId`.\n',
      operationId: 'deleteMetadataV2SensorRulesBySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/metadata/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: MetadataModel.getMetadataV2VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Metadata'],
      summary: 'Gets service version',
      operationId: 'getMetadataV2Version',
    },
  })
