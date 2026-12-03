import { Elysia, t } from 'elysia'
import { LargedataModel } from './model'

export const largedata = new Elysia()
  .post('/largedata/v4', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LargedataModel.postLargedataV4Headers,
    body: LargedataModel.postLargedataV4Body,
    response: {
      200: LargedataModel.postLargedataV4Response200,
      400: LargedataModel.postLargedataV4Response400,
      401: LargedataModel.postLargedataV4Response401,
      403: LargedataModel.postLargedataV4Response403,
      404: LargedataModel.postLargedataV4Response404,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Creates a new data upload',
      description:
        'Creates a new multipart large data upload.  Response contains `dataId`, which is the created large data object identifier.\n',
      operationId: 'postLargedataV4',
      security: [{ Bearer: [] }],
    },
  })
  .get('/largedata/v4/devices/:trackingId/metadata', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataParams,
    query: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataQuery,
    headers: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataHeaders,
    response: {
      200: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataResponse200,
      400: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataResponse400,
      401: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataResponse401,
      403: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataResponse403,
      404: LargedataModel.getLargedataV4DevicesByTrackingIdMetadataResponse404,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Gets metadata listing for all large data for a device',
      description: 'Gets metadata listing for all large data objects for a given device.\n',
      operationId: 'getLargedataV4DevicesByTrackingIdMetadata',
      security: [{ Bearer: [] }],
    },
  })
  .get('/largedata/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: LargedataModel.getLargedataV4HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Largedata'],
      summary: 'Gets service health',
      operationId: 'getLargedataV4Health',
    },
  })
  .get('/largedata/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: LargedataModel.getLargedataV4VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Largedata'],
      summary: 'Gets service version',
      operationId: 'getLargedataV4Version',
    },
  })
  .post('/largedata/v4/:dataId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LargedataModel.postLargedataV4ByDataIdParams,
    query: LargedataModel.postLargedataV4ByDataIdQuery,
    headers: LargedataModel.postLargedataV4ByDataIdHeaders,
    response: {
      204: t.Void(),
      400: LargedataModel.postLargedataV4ByDataIdResponse400,
      401: LargedataModel.postLargedataV4ByDataIdResponse401,
      403: LargedataModel.postLargedataV4ByDataIdResponse403,
      404: LargedataModel.postLargedataV4ByDataIdResponse404,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Completes data upload',
      description:
        'After all parts have been uploaded, this operation completes the upload.\n\nWhen the upload has been completed, it is no longer possible to upload\nnew parts to it but the uploaded data can be downloaded.\n\nThis request has an optional `abort` query\nparameter (the default value is `false`) for aborting the upload instead\nof successfully completing it. If the upload is aborted, all of its\nparts and data are removed from HERE Tracking.\n',
      operationId: 'postLargedataV4ByDataId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/largedata/v4/:dataId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LargedataModel.deleteLargedataV4ByDataIdParams,
    headers: LargedataModel.deleteLargedataV4ByDataIdHeaders,
    response: {
      204: t.Void(),
      400: LargedataModel.deleteLargedataV4ByDataIdResponse400,
      401: LargedataModel.deleteLargedataV4ByDataIdResponse401,
      403: LargedataModel.deleteLargedataV4ByDataIdResponse403,
      404: LargedataModel.deleteLargedataV4ByDataIdResponse404,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Deletes large data',
      description: 'Deletes large data object.\n',
      operationId: 'deleteLargedataV4ByDataId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/largedata/v4/:dataId/data', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LargedataModel.getLargedataV4ByDataIdDataParams,
    query: LargedataModel.getLargedataV4ByDataIdDataQuery,
    headers: LargedataModel.getLargedataV4ByDataIdDataHeaders,
    response: {
      200: t.Void(),
      400: LargedataModel.getLargedataV4ByDataIdDataResponse400,
      401: LargedataModel.getLargedataV4ByDataIdDataResponse401,
      403: LargedataModel.getLargedataV4ByDataIdDataResponse403,
      404: LargedataModel.getLargedataV4ByDataIdDataResponse404,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Gets large data object',
      description:
        'Downloads a part of large data.\n\nThe data to be downloaded is identified with `dataId`. \n`offset` query paremeter specifies the first byte of the data,\nand `count` indicates how many bytes of the data is to be downloaded\nstarting from and including the `offset`. The default value for `offset`\nis zero and the for `count` it is the total size of the data.\n\nThe size of one downloaded data part must be between 1 byte and 10 MB.\n',
      operationId: 'getLargedataV4ByDataIdData',
      security: [{ Bearer: [] }],
    },
  })
  .get('/largedata/v4/:dataId/metadata', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LargedataModel.getLargedataV4ByDataIdMetadataParams,
    headers: LargedataModel.getLargedataV4ByDataIdMetadataHeaders,
    response: {
      200: LargedataModel.getLargedataV4ByDataIdMetadataResponse200,
      400: LargedataModel.getLargedataV4ByDataIdMetadataResponse400,
      401: LargedataModel.getLargedataV4ByDataIdMetadataResponse401,
      403: LargedataModel.getLargedataV4ByDataIdMetadataResponse403,
      404: LargedataModel.getLargedataV4ByDataIdMetadataResponse404,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Gets metadata for a large data object',
      description: 'Gets metadata for a large data object.\n',
      operationId: 'getLargedataV4ByDataIdMetadata',
      security: [{ Bearer: [] }],
    },
  })
  .get('/largedata/v4/:dataId/parts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LargedataModel.getLargedataV4ByDataIdPartsParams,
    query: LargedataModel.getLargedataV4ByDataIdPartsQuery,
    headers: LargedataModel.getLargedataV4ByDataIdPartsHeaders,
    response: {
      200: LargedataModel.getLargedataV4ByDataIdPartsResponse200,
      400: LargedataModel.getLargedataV4ByDataIdPartsResponse400,
      401: LargedataModel.getLargedataV4ByDataIdPartsResponse401,
      403: LargedataModel.getLargedataV4ByDataIdPartsResponse403,
      404: LargedataModel.getLargedataV4ByDataIdPartsResponse404,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Gets parts information listing for a large data object',
      description: 'Gets information about uploaded parts for a large data object.\n',
      operationId: 'getLargedataV4ByDataIdParts',
      security: [{ Bearer: [] }],
    },
  })
  .put('/largedata/v4/:dataId/parts/:partNumber', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberParams,
    query: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberQuery,
    headers: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberHeaders,
    body: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberBody,
    response: {
      204: t.Void(),
      400: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberResponse400,
      401: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberResponse401,
      403: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberResponse403,
      404: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberResponse404,
      409: LargedataModel.putLargedataV4ByDataIdPartsByPartNumberResponse409,
    },
    detail: {
      tags: ['Largedata'],
      summary: 'Uploads a part of a large data',
      description:
        'Uploads a part of large data. The part is identified with `dataId` and a part number.\n\nPart upload has the following limits:\n* The part numbers must start from 1, be no greater than 10000 and be consecutive.\n* The size of one uploaded data part must be between 1 byte and 1 MB.\n* Parts re-uploaded with the same `partNumber` are overridden.\n* Only `application/octet-stream` Content-Type is supported.\n\nParts can be uploaded in any order, the `partNumber` determines their\nposition in the total data.\n\nThe optional `md5` query parameter can be used to provide the MD5\ndigest for the uploaded data part. If it is specified and does not match\nto the received data, HERE Tracking returns HTTP status 400.\n\nIf the data upload is still in ***preparing*** state, HERE Tracking\nreturns HTTP status 409.\n',
      operationId: 'putLargedataV4ByDataIdPartsByPartNumber',
      security: [{ Bearer: [] }],
    },
  })
