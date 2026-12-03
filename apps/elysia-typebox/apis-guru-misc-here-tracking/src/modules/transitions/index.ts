import { Elysia, t } from 'elysia'
import { TransitionsModel } from './model'

export const transitions = new Elysia()
  .get('/transitions/v2/devices/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TransitionsModel.getTransitionsV2DevicesByTrackingIdParams,
    query: TransitionsModel.getTransitionsV2DevicesByTrackingIdQuery,
    headers: TransitionsModel.getTransitionsV2DevicesByTrackingIdHeaders,
    response: {
      200: TransitionsModel.getTransitionsV2DevicesByTrackingIdResponse200,
      400: TransitionsModel.getTransitionsV2DevicesByTrackingIdResponse400,
      401: TransitionsModel.getTransitionsV2DevicesByTrackingIdResponse401,
      403: TransitionsModel.getTransitionsV2DevicesByTrackingIdResponse403,
      404: TransitionsModel.getTransitionsV2DevicesByTrackingIdResponse404,
    },
    detail: {
      tags: ['Transitions'],
      summary: 'Gets transitions for a device',
      description:
        'Gets all transitions that were recorded within a specific time range.\nDefine the range with `before` and `after` parameters.\nThe returned transitions are listed in descending order based on their timestamps.\n\nNote:\n---\nBy default, the `after` parameter value is 0, and the `before` parameter is set to the current\nsystem time. \nAlways make sure to specify `before` and `after` parameters explicitly, as otherwise it may \ntake a very long time for an API call to complete.\n\nThe `count` and `pageToken` parameters are used for pagination.\n',
      operationId: 'getTransitionsV2DevicesByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/transitions/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: TransitionsModel.getTransitionsV2HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Transitions'],
      summary: 'Gets service health',
      operationId: 'getTransitionsV2Health',
    },
  })
  .get('/transitions/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: TransitionsModel.getTransitionsV2VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Transitions'],
      summary: 'Gets service version',
      operationId: 'getTransitionsV2Version',
    },
  })
