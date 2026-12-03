import { Elysia, t } from 'elysia'
import { ShadowsModel } from './model'

export const shadows = new Elysia()
  .post('/shadows/v2/batch', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ShadowsModel.postShadowsV2BatchQuery,
    headers: ShadowsModel.postShadowsV2BatchHeaders,
    body: ShadowsModel.postShadowsV2BatchBody,
    response: {
      200: ShadowsModel.postShadowsV2BatchResponse200,
      400: ShadowsModel.postShadowsV2BatchResponse400,
      401: ShadowsModel.postShadowsV2BatchResponse401,
      403: ShadowsModel.postShadowsV2BatchResponse403,
    },
    detail: {
      tags: ['Shadows'],
      summary: 'Gets a batch of device shadows',
      description:
        'Gets device shadows for multiple devices. One can get shadows for a\nmaximum of 100 devices per request.\n\nIn case `after` parameter is provided, only the device\nshadows that were modified on or after the specified timestamp\nwill be retrieved.\n',
      operationId: 'postShadowsV2Batch',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shadows/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: ShadowsModel.getShadowsV2HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Shadows'],
      summary: 'Gets service health',
      operationId: 'getShadowsV2Health',
    },
  })
  .get('/shadows/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: ShadowsModel.getShadowsV2VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Shadows'],
      summary: 'Gets service version',
      operationId: 'getShadowsV2Version',
    },
  })
  .get('/shadows/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ShadowsModel.getShadowsV2ByTrackingIdParams,
    query: ShadowsModel.getShadowsV2ByTrackingIdQuery,
    headers: ShadowsModel.getShadowsV2ByTrackingIdHeaders,
    response: {
      200: ShadowsModel.getShadowsV2ByTrackingIdResponse200,
      400: ShadowsModel.getShadowsV2ByTrackingIdResponse400,
      401: ShadowsModel.getShadowsV2ByTrackingIdResponse401,
      403: ShadowsModel.getShadowsV2ByTrackingIdResponse403,
      404: ShadowsModel.getShadowsV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Shadows'],
      summary: 'Gets a device shadow',
      description:
        'Gets the `trackingId` device shadow that contains both `reported` and `desired` shadows.\n\nIf a `shipmentId` is used instead of a `trackingId`, it will return a\nshadow of the device that was most recently active for the shipment. If the shipment\nis still pending or it has been cancelled or completed, an empty shadow will be returned.\n',
      operationId: 'getShadowsV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/shadows/v2/:trackingId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShadowsModel.putShadowsV2ByTrackingIdParams,
    query: ShadowsModel.putShadowsV2ByTrackingIdQuery,
    headers: ShadowsModel.putShadowsV2ByTrackingIdHeaders,
    body: ShadowsModel.putShadowsV2ByTrackingIdBody,
    response: {
      200: ShadowsModel.putShadowsV2ByTrackingIdResponse200,
      400: ShadowsModel.putShadowsV2ByTrackingIdResponse400,
      401: ShadowsModel.putShadowsV2ByTrackingIdResponse401,
      403: ShadowsModel.putShadowsV2ByTrackingIdResponse403,
      404: t.Void(),
      409: ShadowsModel.putShadowsV2ByTrackingIdResponse409,
      413: ShadowsModel.putShadowsV2ByTrackingIdResponse413,
    },
    detail: {
      tags: ['Shadows'],
      summary: 'Updates a device shadow',
      description:
        'Updates the `trackingId` device desired shadow.\n\nThe device shadow consists of `reported` and `desired` shadows. \nOnly the `desired` shadow can be updated via this endpoint.\nThe `reported` shadow is updated automatically when the device sends telemetry to the ingestion endpoint.\n',
      operationId: 'putShadowsV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/shadows/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ShadowsModel.deleteShadowsV2ByTrackingIdParams,
    query: ShadowsModel.deleteShadowsV2ByTrackingIdQuery,
    headers: ShadowsModel.deleteShadowsV2ByTrackingIdHeaders,
    response: {
      204: t.Void(),
      400: ShadowsModel.deleteShadowsV2ByTrackingIdResponse400,
      401: ShadowsModel.deleteShadowsV2ByTrackingIdResponse401,
      403: ShadowsModel.deleteShadowsV2ByTrackingIdResponse403,
      404: ShadowsModel.deleteShadowsV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Shadows'],
      summary: 'Clears a device shadow',
      description:
        'Deletes the device shadow of the `trackingId` device.\n\nBy default, all the values of the `desired` and `reported` shadow objects will be cleared, leaving them empty.\n\nIf either `desired` or `reported` query parameter is set to `false`, that part of the shadow remains as it is.\n',
      operationId: 'deleteShadowsV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shadows/v2/:trackingId/:state', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ShadowsModel.getShadowsV2ByTrackingIdByStateParams,
    query: ShadowsModel.getShadowsV2ByTrackingIdByStateQuery,
    headers: ShadowsModel.getShadowsV2ByTrackingIdByStateHeaders,
    response: {
      200: ShadowsModel.getShadowsV2ByTrackingIdByStateResponse200,
      400: ShadowsModel.getShadowsV2ByTrackingIdByStateResponse400,
      401: ShadowsModel.getShadowsV2ByTrackingIdByStateResponse401,
      403: ShadowsModel.getShadowsV2ByTrackingIdByStateResponse403,
      404: ShadowsModel.getShadowsV2ByTrackingIdByStateResponse404,
    },
    detail: {
      tags: ['Shadows'],
      summary: 'Gets reported or desired state object of a device',
      description:
        'Gets the `reported` or `desired` state object of the device `trackingId`, that is the `reported` or `desired` device shadow.\n',
      operationId: 'getShadowsV2ByTrackingIdByState',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shadows/v2/:trackingId/:state/:selector', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorParams,
    query: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorQuery,
    headers: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorHeaders,
    response: {
      200: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorResponse200,
      400: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorResponse400,
      401: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorResponse401,
      403: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorResponse403,
      404: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorResponse404,
      422: ShadowsModel.getShadowsV2ByTrackingIdByStateBySelectorResponse422,
    },
    detail: {
      tags: ['Shadows'],
      summary: 'Gets a value of a shadow property',
      description:
        'Gets a value of a single property of either `desired` or `reported` state objects of a device.\nOne can use JSON selectors to specify the target property or reference it by name.\nIn case the property contains an object, the entire object will be returned in the response.\n\nThe JSON selector can be nested like this: `payload/time/minutes`\n',
      operationId: 'getShadowsV2ByTrackingIdByStateBySelector',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shadows/v4', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShadowsModel.getShadowsV4Query,
    headers: ShadowsModel.getShadowsV4Headers,
    response: {
      200: ShadowsModel.getShadowsV4Response200,
      400: ShadowsModel.getShadowsV4Response400,
      401: ShadowsModel.getShadowsV4Response401,
      403: ShadowsModel.getShadowsV4Response403,
      404: ShadowsModel.getShadowsV4Response404,
    },
    detail: {
      tags: ['Shadows'],
      summary: 'Gets all shadows',
      description: 'Gets all device shadows of a project.\n',
      operationId: 'getShadowsV4',
      security: [{ Bearer: [] }],
    },
  })
