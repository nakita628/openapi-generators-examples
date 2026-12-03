import { Elysia, t } from 'elysia'
import { AliasesModel } from './model'

export const aliases = new Elysia()
  .get('/aliases/v2', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.getAliasesV2Query,
    headers: AliasesModel.getAliasesV2Headers,
    response: {
      200: AliasesModel.getAliasesV2Response200,
      400: AliasesModel.getAliasesV2Response400,
      401: AliasesModel.getAliasesV2Response401,
      403: AliasesModel.getAliasesV2Response403,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Gets all aliases',
      description:
        "Gets all aliases of a project.\n\nIf `type` query parameter is provided, the response will contain\nonly aliases of the given type.\n\nIf `externalId` query parameter is specified, the\nresponse will contain only aliases that match the given\nexternal ID. The following wildcards can be used:\n'*' matches any number of any characters,\n'?' matches a single character.\n\nIf `after` query parameter is provided, the successful response will only\ncontain aliases that were created after the specified timestamp.\nParameters `after` and `pageToken` are mutually exclusive and cannot be provided at the same time.\n\nThe returned results are sorted in ascending order by the alias creation time.\n",
      operationId: 'getAliasesV2',
      security: [{ Bearer: [] }],
    },
  })
  .get('/aliases/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: AliasesModel.getAliasesV2HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Aliases'],
      summary: 'Gets service health',
      operationId: 'getAliasesV2Health',
    },
  })
  .get('/aliases/v2/trackingId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.getAliasesV2TrackingIdQuery,
    headers: AliasesModel.getAliasesV2TrackingIdHeaders,
    response: {
      200: AliasesModel.getAliasesV2TrackingIdResponse200,
      400: AliasesModel.getAliasesV2TrackingIdResponse400,
      401: AliasesModel.getAliasesV2TrackingIdResponse401,
      403: AliasesModel.getAliasesV2TrackingIdResponse403,
      404: AliasesModel.getAliasesV2TrackingIdResponse404,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Gets the tracking ID associated with an alias',
      description: 'Gets the `trackingId` associated with an alias.\n',
      operationId: 'getAliasesV2TrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/aliases/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: AliasesModel.getAliasesV2VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Aliases'],
      summary: 'Gets service version',
      operationId: 'getAliasesV2Version',
    },
  })
  .get('/aliases/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.getAliasesV2ByTrackingIdParams,
    query: AliasesModel.getAliasesV2ByTrackingIdQuery,
    headers: AliasesModel.getAliasesV2ByTrackingIdHeaders,
    response: {
      200: AliasesModel.getAliasesV2ByTrackingIdResponse200,
      400: AliasesModel.getAliasesV2ByTrackingIdResponse400,
      401: AliasesModel.getAliasesV2ByTrackingIdResponse401,
      403: AliasesModel.getAliasesV2ByTrackingIdResponse403,
      404: AliasesModel.getAliasesV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Gets all aliases of a device',
      description:
        'Gets all aliases of a device identified by the `trackingId`.\n\nIf the request is supplied with a `type` query parameter, the response will contain\nonly aliases of the given type.\n',
      operationId: 'getAliasesV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/aliases/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.deleteAliasesV2ByTrackingIdParams,
    query: AliasesModel.deleteAliasesV2ByTrackingIdQuery,
    headers: AliasesModel.deleteAliasesV2ByTrackingIdHeaders,
    response: {
      204: t.Void(),
      400: AliasesModel.deleteAliasesV2ByTrackingIdResponse400,
      401: AliasesModel.deleteAliasesV2ByTrackingIdResponse401,
      403: AliasesModel.deleteAliasesV2ByTrackingIdResponse403,
      404: AliasesModel.deleteAliasesV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Deletes all aliases of a device',
      description:
        'Deletes all aliases of a device identified by the `trackingId`.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteAliasesV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/aliases/v2/:trackingId/batch', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.putAliasesV2ByTrackingIdBatchParams,
    query: AliasesModel.putAliasesV2ByTrackingIdBatchQuery,
    headers: AliasesModel.putAliasesV2ByTrackingIdBatchHeaders,
    body: AliasesModel.putAliasesV2ByTrackingIdBatchBody,
    response: {
      201: t.Void(),
      400: AliasesModel.putAliasesV2ByTrackingIdBatchResponse400,
      401: AliasesModel.putAliasesV2ByTrackingIdBatchResponse401,
      403: AliasesModel.putAliasesV2ByTrackingIdBatchResponse403,
      404: AliasesModel.putAliasesV2ByTrackingIdBatchResponse404,
      409: AliasesModel.putAliasesV2ByTrackingIdBatchResponse409,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Creates multiple aliases for a device',
      description:
        'Creates a set of aliases for a device identified by the `trackingId`. \nAn alias must be unique within a project.\n',
      operationId: 'putAliasesV2ByTrackingIdBatch',
      security: [{ Bearer: [] }],
    },
  })
  .get('/aliases/v2/:trackingId/:type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.getAliasesV2ByTrackingIdByTypeParams,
    query: AliasesModel.getAliasesV2ByTrackingIdByTypeQuery,
    headers: AliasesModel.getAliasesV2ByTrackingIdByTypeHeaders,
    response: {
      200: AliasesModel.getAliasesV2ByTrackingIdByTypeResponse200,
      400: AliasesModel.getAliasesV2ByTrackingIdByTypeResponse400,
      401: AliasesModel.getAliasesV2ByTrackingIdByTypeResponse401,
      403: AliasesModel.getAliasesV2ByTrackingIdByTypeResponse403,
      404: AliasesModel.getAliasesV2ByTrackingIdByTypeResponse404,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Gets all aliases of a specified type for a device',
      description:
        'Gets all aliases of a specified type for a device identified by the `trackingId`.',
      operationId: 'getAliasesV2ByTrackingIdByType',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/aliases/v2/:trackingId/:type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.deleteAliasesV2ByTrackingIdByTypeParams,
    query: AliasesModel.deleteAliasesV2ByTrackingIdByTypeQuery,
    headers: AliasesModel.deleteAliasesV2ByTrackingIdByTypeHeaders,
    response: {
      204: t.Void(),
      400: AliasesModel.deleteAliasesV2ByTrackingIdByTypeResponse400,
      401: AliasesModel.deleteAliasesV2ByTrackingIdByTypeResponse401,
      403: AliasesModel.deleteAliasesV2ByTrackingIdByTypeResponse403,
      404: AliasesModel.deleteAliasesV2ByTrackingIdByTypeResponse404,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Deletes all aliases of a specified type for a device',
      description:
        'Deletes all aliases of a specified type for a device identified by the `trackingId`.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteAliasesV2ByTrackingIdByType',
      security: [{ Bearer: [] }],
    },
  })
  .put('/aliases/v2/:trackingId/:type/:externalId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdParams,
    query: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdQuery,
    headers: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdHeaders,
    response: {
      201: t.Void(),
      400: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdResponse400,
      401: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdResponse401,
      403: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdResponse403,
      404: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdResponse404,
      409: AliasesModel.putAliasesV2ByTrackingIdByTypeByExternalIdResponse409,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Creates an alias',
      description:
        'Creates an alias for the `trackingId`. An alias must be unique within a project.\n',
      operationId: 'putAliasesV2ByTrackingIdByTypeByExternalId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/aliases/v2/:trackingId/:type/:externalId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.deleteAliasesV2ByTrackingIdByTypeByExternalIdParams,
    query: AliasesModel.deleteAliasesV2ByTrackingIdByTypeByExternalIdQuery,
    headers: AliasesModel.deleteAliasesV2ByTrackingIdByTypeByExternalIdHeaders,
    response: {
      204: t.Void(),
      400: AliasesModel.deleteAliasesV2ByTrackingIdByTypeByExternalIdResponse400,
      401: AliasesModel.deleteAliasesV2ByTrackingIdByTypeByExternalIdResponse401,
      403: AliasesModel.deleteAliasesV2ByTrackingIdByTypeByExternalIdResponse403,
      404: AliasesModel.deleteAliasesV2ByTrackingIdByTypeByExternalIdResponse404,
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Deletes an alias',
      description: 'Deletes the specified alias.\n',
      operationId: 'deleteAliasesV2ByTrackingIdByTypeByExternalId',
      security: [{ Bearer: [] }],
    },
  })
