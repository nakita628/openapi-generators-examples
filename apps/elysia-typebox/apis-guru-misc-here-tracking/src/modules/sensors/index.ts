import { Elysia, t } from 'elysia'
import { SensorsModel } from './model'

export const sensors = new Elysia()
  .get('/sensors/v3', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SensorsModel.getSensorsV3Query,
    headers: SensorsModel.getSensorsV3Headers,
    response: {
      200: SensorsModel.getSensorsV3Response200,
      400: SensorsModel.getSensorsV3Response400,
      401: SensorsModel.getSensorsV3Response401,
      403: SensorsModel.getSensorsV3Response403,
    },
    detail: {
      tags: ['Sensors'],
      summary: 'Gets all sensor rules',
      description: 'Gets all sensor rules definitions.',
      operationId: 'getSensorsV3',
      security: [{ Bearer: [] }],
    },
  })
  .post('/sensors/v3', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SensorsModel.postSensorsV3Query,
    headers: SensorsModel.postSensorsV3Headers,
    body: SensorsModel.postSensorsV3Body,
    response: {
      201: SensorsModel.postSensorsV3Response201,
      400: SensorsModel.postSensorsV3Response400,
      401: SensorsModel.postSensorsV3Response401,
      403: SensorsModel.postSensorsV3Response403,
    },
    detail: {
      tags: ['Sensors'],
      summary: 'Creates a sensor rule',
      description:
        'Creates a sensor rule of the specified rule type.\nAfter the sensor rule has been created, it needs to be associated to a device to get activated.\n\nFor a sensor rule of the battery, humidity, pressure and temperature type, a `range` parameter needs \nto be specified, defining both upper and lower thresholds for the sensor readings. \nWhen the device ingests data, the reported sensor reading is compared to the defined range \nand in case in or out of range transition has taken place, an event gets triggered.\n\nFor a sensor rule of the acceleration type, a `threshold` parameter needs \nto be specified, defining the acceleration threshold value.\nEvery time the device reports its accelerometer sensor reading being above the threshold, \nan event gets triggered.\n\nFor a sensor rule of the attach and tamper types, no additional parameters\nneed to be specified.\nThe attach sensor detects whether the device is attached to some object (for example to an \nasset).\nThe tamper sensor detects whether the device cover is open or closed. When the cover is open,\nthe device is considered to be tampered with.\nEvery time the device reports getting attached, detached, tampered with or left with the \ncover closed (that is, not tampered with), an event gets triggered.\n\nWhen a sensor rule has been successfully created, the response body will contain the created rule ID.\n',
      operationId: 'postSensorsV3',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/sensors/v3', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SensorsModel.deleteSensorsV3Query,
    headers: SensorsModel.deleteSensorsV3Headers,
    response: {
      204: t.Void(),
      400: SensorsModel.deleteSensorsV3Response400,
      401: SensorsModel.deleteSensorsV3Response401,
      403: SensorsModel.deleteSensorsV3Response403,
    },
    detail: {
      tags: ['Sensors'],
      summary: 'Deletes all sensor rules',
      description:
        'Deletes all sensor rules of a project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteSensorsV3',
      security: [{ Bearer: [] }],
    },
  })
  .get('/sensors/v3/health', () => { throw new Error('Not implemented') }, {
    response: { 200: SensorsModel.getSensorsV3HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Sensors'],
      summary: 'Gets service health',
      operationId: 'getSensorsV3Health',
    },
  })
  .get('/sensors/v3/version', () => { throw new Error('Not implemented') }, {
    response: { 200: SensorsModel.getSensorsV3VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Sensors'],
      summary: 'Gets service version',
      operationId: 'getSensorsV3Version',
    },
  })
  .get('/sensors/v3/:sensorRuleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SensorsModel.getSensorsV3BySensorRuleIdParams,
    headers: SensorsModel.getSensorsV3BySensorRuleIdHeaders,
    response: {
      200: SensorsModel.getSensorsV3BySensorRuleIdResponse200,
      400: SensorsModel.getSensorsV3BySensorRuleIdResponse400,
      401: SensorsModel.getSensorsV3BySensorRuleIdResponse401,
      403: SensorsModel.getSensorsV3BySensorRuleIdResponse403,
      404: SensorsModel.getSensorsV3BySensorRuleIdResponse404,
    },
    detail: {
      tags: ['Sensors'],
      summary: 'Gets a single sensor rule',
      description: 'Gets details of a single sensor rule identified by the `sensorRuleId`.\n',
      operationId: 'getSensorsV3BySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/sensors/v3/:sensorRuleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SensorsModel.putSensorsV3BySensorRuleIdParams,
    headers: SensorsModel.putSensorsV3BySensorRuleIdHeaders,
    body: SensorsModel.putSensorsV3BySensorRuleIdBody,
    response: {
      200: SensorsModel.putSensorsV3BySensorRuleIdResponse200,
      400: SensorsModel.putSensorsV3BySensorRuleIdResponse400,
      401: SensorsModel.putSensorsV3BySensorRuleIdResponse401,
      403: SensorsModel.putSensorsV3BySensorRuleIdResponse403,
      404: SensorsModel.putSensorsV3BySensorRuleIdResponse404,
    },
    detail: {
      tags: ['Sensors'],
      summary: 'Updates a single sensor rule',
      description:
        'Updates the sensor rule `sensorRuleId` name, description and range or threshold.\nThe sensor rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\nIf the sensor rule has been updated successfully, the response will contain the updated rule details.\n',
      operationId: 'putSensorsV3BySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/sensors/v3/:sensorRuleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SensorsModel.deleteSensorsV3BySensorRuleIdParams,
    headers: SensorsModel.deleteSensorsV3BySensorRuleIdHeaders,
    response: {
      204: t.Void(),
      400: SensorsModel.deleteSensorsV3BySensorRuleIdResponse400,
      401: SensorsModel.deleteSensorsV3BySensorRuleIdResponse401,
      403: SensorsModel.deleteSensorsV3BySensorRuleIdResponse403,
      404: SensorsModel.deleteSensorsV3BySensorRuleIdResponse404,
      409: SensorsModel.deleteSensorsV3BySensorRuleIdResponse409,
    },
    detail: {
      tags: ['Sensors'],
      summary: 'Deletes a sensor rule',
      description: 'Deletes a sensor rule identified by the `sensorRuleId`.\n',
      operationId: 'deleteSensorsV3BySensorRuleId',
      security: [{ Bearer: [] }],
    },
  })
