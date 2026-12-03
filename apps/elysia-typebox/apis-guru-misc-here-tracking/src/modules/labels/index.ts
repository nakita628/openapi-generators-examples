import { Elysia, t } from 'elysia'
import { LabelsModel } from './model'

export const labels = new Elysia()
  .get('/labels/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: LabelsModel.getLabelsV4HealthResponse200, 500: t.Void() },
    detail: { tags: ['Labels'], summary: 'Gets service health', operationId: 'getLabelsV4Health' },
  })
  .get('/labels/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: LabelsModel.getLabelsV4VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Labels'],
      summary: 'Gets service version',
      operationId: 'getLabelsV4Version',
    },
  })
  .get('/labels/v4/:resourceType', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsV4ByResourceTypeParams,
    query: LabelsModel.getLabelsV4ByResourceTypeQuery,
    headers: LabelsModel.getLabelsV4ByResourceTypeHeaders,
    response: {
      200: LabelsModel.getLabelsV4ByResourceTypeResponse200,
      400: LabelsModel.getLabelsV4ByResourceTypeResponse400,
      401: LabelsModel.getLabelsV4ByResourceTypeResponse401,
      403: LabelsModel.getLabelsV4ByResourceTypeResponse403,
      404: LabelsModel.getLabelsV4ByResourceTypeResponse404,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Gets all labels of a resource type',
      description:
        'Gets all labels of the resource type `resourceType` within a project.\n\nThe `fields` parameter specifies which fields should be added to the response body \n(for example, `resourceId`).\n\nThe `labels` query parameter is specified as a label filter, and only the matching\nresults will be returned:\n\n"?labels[priority]=high&labels[group]=group1&fields=resourceId,labels"\n"?labels[group]=*"\n',
      operationId: 'getLabelsV4ByResourceType',
      security: [{ Bearer: [] }],
    },
  })
  .get('/labels/v4/:resourceType/keys', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsV4ByResourceTypeKeysParams,
    query: LabelsModel.getLabelsV4ByResourceTypeKeysQuery,
    headers: LabelsModel.getLabelsV4ByResourceTypeKeysHeaders,
    response: {
      200: LabelsModel.getLabelsV4ByResourceTypeKeysResponse200,
      400: LabelsModel.getLabelsV4ByResourceTypeKeysResponse400,
      401: LabelsModel.getLabelsV4ByResourceTypeKeysResponse401,
      403: LabelsModel.getLabelsV4ByResourceTypeKeysResponse403,
      404: LabelsModel.getLabelsV4ByResourceTypeKeysResponse404,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Gets all label keys of a resource type',
      description: 'Gets all label keys of the resource type `resourceType`.\n',
      operationId: 'getLabelsV4ByResourceTypeKeys',
      security: [{ Bearer: [] }],
    },
  })
  .get('/labels/v4/:resourceType/keys/:key/values', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesParams,
    query: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesQuery,
    headers: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesHeaders,
    response: {
      200: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesResponse200,
      400: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesResponse400,
      401: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesResponse401,
      403: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesResponse403,
      404: LabelsModel.getLabelsV4ByResourceTypeKeysByKeyValuesResponse404,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Gets all values of a label',
      description: 'Gets all values of the label `key` for the resource type `resourceType`.\n',
      operationId: 'getLabelsV4ByResourceTypeKeysByKeyValues',
      security: [{ Bearer: [] }],
    },
  })
  .get('/labels/v4/:resourceType/:resourceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsV4ByResourceTypeByResourceIdParams,
    query: LabelsModel.getLabelsV4ByResourceTypeByResourceIdQuery,
    headers: LabelsModel.getLabelsV4ByResourceTypeByResourceIdHeaders,
    response: {
      200: LabelsModel.getLabelsV4ByResourceTypeByResourceIdResponse200,
      400: LabelsModel.getLabelsV4ByResourceTypeByResourceIdResponse400,
      401: LabelsModel.getLabelsV4ByResourceTypeByResourceIdResponse401,
      403: LabelsModel.getLabelsV4ByResourceTypeByResourceIdResponse403,
      404: LabelsModel.getLabelsV4ByResourceTypeByResourceIdResponse404,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Gets all labels of a resource',
      description: 'Gets all labels of the resource `resourceId`.\n',
      operationId: 'getLabelsV4ByResourceTypeByResourceId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/labels/v4/:resourceType/:resourceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdParams,
    query: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdQuery,
    headers: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdHeaders,
    response: {
      204: t.Void(),
      400: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdResponse400,
      401: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdResponse401,
      403: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdResponse403,
      404: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdResponse404,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Deletes all labels of a resource',
      description: 'Deletes all labels of the resource `resourceId`.\n',
      operationId: 'deleteLabelsV4ByResourceTypeByResourceId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/labels/v4/:resourceType/:resourceId/batch', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchParams,
    query: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchQuery,
    headers: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchHeaders,
    body: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchBody,
    response: {
      201: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchResponse201,
      400: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchResponse400,
      401: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchResponse401,
      403: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchResponse403,
      404: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchResponse404,
      409: LabelsModel.putLabelsV4ByResourceTypeByResourceIdBatchResponse409,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Creates a set of labels for a resource',
      description: 'Creates a set of labels for the resource `resourceId`.\n',
      operationId: 'putLabelsV4ByResourceTypeByResourceIdBatch',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/labels/v4/:resourceType/:resourceId/:key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyParams,
    query: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyQuery,
    headers: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyHeaders,
    response: {
      204: t.Void(),
      400: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse400,
      401: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse401,
      403: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse403,
      404: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse404,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Deletes all labels of a resource by a label key',
      description: 'Deletes all the labels that have the key `key` of the resource `resourceId`.\n',
      operationId: 'deleteLabelsV4ByResourceTypeByResourceIdByKey',
      security: [{ Bearer: [] }],
    },
  })
  .put('/labels/v4/:resourceType/:resourceId/:key/:value', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueParams,
    query: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueQuery,
    headers: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueHeaders,
    response: {
      201: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse201,
      400: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse400,
      401: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse401,
      403: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse403,
      404: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse404,
      409: LabelsModel.putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse409,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Creates a label for a resource',
      description: 'Creates a label for the resource `resourceId`.\n',
      operationId: 'putLabelsV4ByResourceTypeByResourceIdByKeyByValue',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/labels/v4/:resourceType/:resourceId/:key/:value', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueParams,
    query: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueQuery,
    headers: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueHeaders,
    response: {
      204: t.Void(),
      400: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse400,
      401: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse401,
      403: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse403,
      404: LabelsModel.deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse404,
    },
    detail: {
      tags: ['Labels'],
      summary: 'Deletes a label of a resource',
      description: 'Deletes the label `key`-`value` of the resource `resourceId`.\n',
      operationId: 'deleteLabelsV4ByResourceTypeByResourceIdByKeyByValue',
      security: [{ Bearer: [] }],
    },
  })
