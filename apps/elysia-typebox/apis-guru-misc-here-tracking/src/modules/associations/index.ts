import { Elysia, t } from 'elysia'
import { AssociationsModel } from './model'

export const associations = new Elysia()
  .put('/associations/v3/devices/batchUpdate', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: AssociationsModel.putAssociationsV3DevicesBatchUpdateQuery,
    headers: AssociationsModel.putAssociationsV3DevicesBatchUpdateHeaders,
    body: AssociationsModel.putAssociationsV3DevicesBatchUpdateBody,
    response: {
      201: t.Void(),
      400: AssociationsModel.putAssociationsV3DevicesBatchUpdateResponse400,
      401: AssociationsModel.putAssociationsV3DevicesBatchUpdateResponse401,
      403: AssociationsModel.putAssociationsV3DevicesBatchUpdateResponse403,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Updates rules associations for devices',
      description: 'Updates rules associated with devices.\n',
      operationId: 'putAssociationsV3DevicesBatchUpdate',
      security: [{ Bearer: [] }],
    },
  })
  .post(
    '/associations/v3/devices/:trackingId/batchCreate',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchCreateParams,
      query: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchCreateQuery,
      headers: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchCreateHeaders,
      body: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchCreateBody,
      response: {
        201: t.Void(),
        400: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchCreateResponse400,
        401: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchCreateResponse401,
        403: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchCreateResponse403,
      },
      detail: {
        tags: ['Associations'],
        summary: 'Associates rules with a device',
        description: 'Associates rules with the device `trackingId`.\n',
        operationId: 'postAssociationsV3DevicesByTrackingIdBatchCreate',
        security: [{ Bearer: [] }],
      },
    },
  )
  .post(
    '/associations/v3/devices/:trackingId/batchDelete',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchDeleteParams,
      query: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchDeleteQuery,
      headers: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchDeleteHeaders,
      body: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchDeleteBody,
      response: {
        204: t.Void(),
        400: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchDeleteResponse400,
        401: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchDeleteResponse401,
        403: AssociationsModel.postAssociationsV3DevicesByTrackingIdBatchDeleteResponse403,
      },
      detail: {
        tags: ['Associations'],
        summary: 'Disassociates rules from a device',
        description: 'Disassociates rules from the device identified by `trackingId`.\n',
        operationId: 'postAssociationsV3DevicesByTrackingIdBatchDelete',
        security: [{ Bearer: [] }],
      },
    },
  )
  .get('/associations/v3/geofences/:geofenceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdParams,
    query: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdQuery,
    headers: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdHeaders,
    response: {
      200: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdResponse200,
      400: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdResponse400,
      401: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdResponse401,
      403: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdResponse403,
      404: AssociationsModel.getAssociationsV3GeofencesByGeofenceIdResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Gets all devices associated with a geofence',
      description: 'Gets all devices associated with the geofence `geofenceId`.\n',
      operationId: 'getAssociationsV3GeofencesByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/associations/v3/health', () => { throw new Error('Not implemented') }, {
    response: { 200: AssociationsModel.getAssociationsV3HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Associations'],
      summary: 'Gets service health',
      operationId: 'getAssociationsV3Health',
    },
  })
  .get('/associations/v3/rules/:ruleId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.getAssociationsV3RulesByRuleIdParams,
    query: AssociationsModel.getAssociationsV3RulesByRuleIdQuery,
    headers: AssociationsModel.getAssociationsV3RulesByRuleIdHeaders,
    response: {
      200: AssociationsModel.getAssociationsV3RulesByRuleIdResponse200,
      400: AssociationsModel.getAssociationsV3RulesByRuleIdResponse400,
      401: AssociationsModel.getAssociationsV3RulesByRuleIdResponse401,
      403: AssociationsModel.getAssociationsV3RulesByRuleIdResponse403,
      404: AssociationsModel.getAssociationsV3RulesByRuleIdResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Gets all devices associated with a rule',
      description: 'Gets all devices associated with the rule `ruleId`.\n',
      operationId: 'getAssociationsV3RulesByRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/associations/v3/sensors/:sensorRuleId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdParams,
    query: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdQuery,
    headers: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdHeaders,
    response: {
      200: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdResponse200,
      400: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdResponse400,
      401: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdResponse401,
      403: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdResponse403,
      404: AssociationsModel.getAssociationsV3SensorsBySensorRuleIdResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Gets all devices associated with a sensor rule',
      description: 'Gets all devices associated with the sensor rule `sensorRuleId`.\n',
      operationId: 'getAssociationsV3SensorsBySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/associations/v3/version', () => { throw new Error('Not implemented') }, {
    response: { 200: AssociationsModel.getAssociationsV3VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Associations'],
      summary: 'Gets service version',
      operationId: 'getAssociationsV3Version',
    },
  })
  .get('/associations/v3/:trackingId/geofences', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesParams,
    query: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesQuery,
    headers: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesHeaders,
    response: {
      200: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesResponse200,
      400: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesResponse400,
      401: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesResponse401,
      403: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesResponse403,
      404: AssociationsModel.getAssociationsV3ByTrackingIdGeofencesResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Gets geofences associated with a device',
      description: 'Gets a list of geofences associated with the device `trackingId`.\n',
      operationId: 'getAssociationsV3ByTrackingIdGeofences',
      security: [{ Bearer: [] }],
    },
  })
  .put('/associations/v3/:trackingId/geofences/:geofenceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.putAssociationsV3ByTrackingIdGeofencesByGeofenceIdParams,
    query: AssociationsModel.putAssociationsV3ByTrackingIdGeofencesByGeofenceIdQuery,
    headers: AssociationsModel.putAssociationsV3ByTrackingIdGeofencesByGeofenceIdHeaders,
    response: {
      200: t.Void(),
      201: t.Void(),
      400: AssociationsModel.putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse400,
      401: AssociationsModel.putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse401,
      403: AssociationsModel.putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse403,
      404: AssociationsModel.putAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Associates a device to a geofence',
      description:
        'Associates the device with `trackingId` to the geofence with `geofenceId`.\nWhenever the device enters or exits the associated geofence, an event is generated.\n',
      operationId: 'putAssociationsV3ByTrackingIdGeofencesByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .delete(
    '/associations/v3/:trackingId/geofences/:geofenceId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AssociationsModel.deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdParams,
      query: AssociationsModel.deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdQuery,
      headers: AssociationsModel.deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdHeaders,
      response: {
        204: t.Void(),
        400: AssociationsModel.deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse400,
        401: AssociationsModel.deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse401,
        403: AssociationsModel.deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse403,
        404: AssociationsModel.deleteAssociationsV3ByTrackingIdGeofencesByGeofenceIdResponse404,
      },
      detail: {
        tags: ['Associations'],
        summary: 'Disassociates a device and a geofence',
        description:
          'Deletes an association between the geofence `geofenceId` and the device `trackingId`.\n',
        operationId: 'deleteAssociationsV3ByTrackingIdGeofencesByGeofenceId',
        security: [{ Bearer: [] }],
      },
    },
  )
  .get('/associations/v3/:trackingId/rules', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.getAssociationsV3ByTrackingIdRulesParams,
    query: AssociationsModel.getAssociationsV3ByTrackingIdRulesQuery,
    headers: AssociationsModel.getAssociationsV3ByTrackingIdRulesHeaders,
    response: {
      200: AssociationsModel.getAssociationsV3ByTrackingIdRulesResponse200,
      400: AssociationsModel.getAssociationsV3ByTrackingIdRulesResponse400,
      401: AssociationsModel.getAssociationsV3ByTrackingIdRulesResponse401,
      403: AssociationsModel.getAssociationsV3ByTrackingIdRulesResponse403,
      404: AssociationsModel.getAssociationsV3ByTrackingIdRulesResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Gets rules associated with a device',
      description: 'Gets a list of rules associated with the device `trackingId`.\n',
      operationId: 'getAssociationsV3ByTrackingIdRules',
      security: [{ Bearer: [] }],
    },
  })
  .put('/associations/v3/:trackingId/rules/:ruleId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.putAssociationsV3ByTrackingIdRulesByRuleIdParams,
    query: AssociationsModel.putAssociationsV3ByTrackingIdRulesByRuleIdQuery,
    headers: AssociationsModel.putAssociationsV3ByTrackingIdRulesByRuleIdHeaders,
    response: {
      200: t.Void(),
      201: t.Void(),
      400: AssociationsModel.putAssociationsV3ByTrackingIdRulesByRuleIdResponse400,
      401: AssociationsModel.putAssociationsV3ByTrackingIdRulesByRuleIdResponse401,
      403: AssociationsModel.putAssociationsV3ByTrackingIdRulesByRuleIdResponse403,
      404: AssociationsModel.putAssociationsV3ByTrackingIdRulesByRuleIdResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Associates a device to a rule',
      description:
        'Associates the device with `trackingId` to the rule with `ruleId`.\nWhenever the device behaviour triggers the rule, an event is generated.\n',
      operationId: 'putAssociationsV3ByTrackingIdRulesByRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/associations/v3/:trackingId/rules/:ruleId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.deleteAssociationsV3ByTrackingIdRulesByRuleIdParams,
    query: AssociationsModel.deleteAssociationsV3ByTrackingIdRulesByRuleIdQuery,
    headers: AssociationsModel.deleteAssociationsV3ByTrackingIdRulesByRuleIdHeaders,
    response: {
      204: t.Void(),
      400: AssociationsModel.deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse400,
      401: AssociationsModel.deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse401,
      403: AssociationsModel.deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse403,
      404: AssociationsModel.deleteAssociationsV3ByTrackingIdRulesByRuleIdResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Disassociates a device and a rule',
      description:
        'Deletes an association between the rule `ruleId` and the device `trackingId`.\n',
      operationId: 'deleteAssociationsV3ByTrackingIdRulesByRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/associations/v3/:trackingId/sensors', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.getAssociationsV3ByTrackingIdSensorsParams,
    query: AssociationsModel.getAssociationsV3ByTrackingIdSensorsQuery,
    headers: AssociationsModel.getAssociationsV3ByTrackingIdSensorsHeaders,
    response: {
      200: AssociationsModel.getAssociationsV3ByTrackingIdSensorsResponse200,
      400: AssociationsModel.getAssociationsV3ByTrackingIdSensorsResponse400,
      401: AssociationsModel.getAssociationsV3ByTrackingIdSensorsResponse401,
      403: AssociationsModel.getAssociationsV3ByTrackingIdSensorsResponse403,
      404: AssociationsModel.getAssociationsV3ByTrackingIdSensorsResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Gets sensor rules associated with a device',
      description: 'Gets a list of sensor rules associated with the device `trackingId`.\n',
      operationId: 'getAssociationsV3ByTrackingIdSensors',
      security: [{ Bearer: [] }],
    },
  })
  .put('/associations/v3/:trackingId/sensors/:sensorRuleId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.putAssociationsV3ByTrackingIdSensorsBySensorRuleIdParams,
    query: AssociationsModel.putAssociationsV3ByTrackingIdSensorsBySensorRuleIdQuery,
    headers: AssociationsModel.putAssociationsV3ByTrackingIdSensorsBySensorRuleIdHeaders,
    response: {
      200: t.Void(),
      201: t.Void(),
      400: AssociationsModel.putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse400,
      401: AssociationsModel.putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse401,
      403: AssociationsModel.putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse403,
      404: AssociationsModel.putAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse404,
    },
    detail: {
      tags: ['Associations'],
      summary: 'Associates a device with a sensor rule',
      description:
        'Associates the device with `trackingId` to the sensor rule with `sensorRuleId`.\n\nA single device can only have one sensor rule per sensor type associated.\n\nThe associated sensor rule settings will be automatically synchronised to the `system.sensorAlarmConfig` section of the device\n`desired shadow`.\n\nEvery time the associated sensor rule gets triggered by the device ingestion, an event will be generated.\n',
      operationId: 'putAssociationsV3ByTrackingIdSensorsBySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .delete(
    '/associations/v3/:trackingId/sensors/:sensorRuleId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AssociationsModel.deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdParams,
      query: AssociationsModel.deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdQuery,
      headers: AssociationsModel.deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdHeaders,
      response: {
        204: t.Void(),
        400: AssociationsModel.deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse400,
        401: AssociationsModel.deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse401,
        403: AssociationsModel.deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse403,
        404: AssociationsModel.deleteAssociationsV3ByTrackingIdSensorsBySensorRuleIdResponse404,
      },
      detail: {
        tags: ['Associations'],
        summary: 'Disassociates a device and a sensor rule',
        description:
          'Deletes the association between the sensor rule `sensorRuleId` and the device `trackingId`.\n',
        operationId: 'deleteAssociationsV3ByTrackingIdSensorsBySensorRuleId',
        security: [{ Bearer: [] }],
      },
    },
  )
