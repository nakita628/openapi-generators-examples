import { Elysia, t } from 'elysia'
import { BulkjobsModel } from './model'

export const bulkjobs = new Elysia()
  .get('/bulkjobs/v4/deviceUploads', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BulkjobsModel.getBulkjobsV4DeviceUploadsQuery,
    headers: BulkjobsModel.getBulkjobsV4DeviceUploadsHeaders,
    response: {
      200: BulkjobsModel.getBulkjobsV4DeviceUploadsResponse200,
      400: BulkjobsModel.getBulkjobsV4DeviceUploadsResponse400,
      401: BulkjobsModel.getBulkjobsV4DeviceUploadsResponse401,
      403: BulkjobsModel.getBulkjobsV4DeviceUploadsResponse403,
      404: BulkjobsModel.getBulkjobsV4DeviceUploadsResponse404,
      429: BulkjobsModel.getBulkjobsV4DeviceUploadsResponse429,
    },
    detail: {
      tags: ['Bulk jobs'],
      summary: 'Gets the bulk upload job IDs for a project',
      description:
        'Gets the bulk upload job IDs for a project. The jobs and their results are available for one week.\n',
      operationId: 'getBulkjobsV4DeviceUploads',
      security: [{ Bearer: [] }],
    },
  })
  .post('/bulkjobs/v4/deviceUploads', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: BulkjobsModel.postBulkjobsV4DeviceUploadsQuery,
    headers: BulkjobsModel.postBulkjobsV4DeviceUploadsHeaders,
    body: BulkjobsModel.postBulkjobsV4DeviceUploadsBody,
    response: {
      202: BulkjobsModel.postBulkjobsV4DeviceUploadsResponse202,
      400: BulkjobsModel.postBulkjobsV4DeviceUploadsResponse400,
      401: BulkjobsModel.postBulkjobsV4DeviceUploadsResponse401,
      403: BulkjobsModel.postBulkjobsV4DeviceUploadsResponse403,
      404: BulkjobsModel.postBulkjobsV4DeviceUploadsResponse404,
      412: BulkjobsModel.postBulkjobsV4DeviceUploadsResponse412,
      429: BulkjobsModel.postBulkjobsV4DeviceUploadsResponse429,
    },
    detail: {
      tags: ['Bulk jobs'],
      summary: 'Starts bulk upload',
      description: 'Starts bulk upload process\n',
      operationId: 'postBulkjobsV4DeviceUploads',
      security: [{ Bearer: [] }],
    },
  })
  .patch('/bulkjobs/v4/deviceUploads/:jobId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdParams,
    query: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdQuery,
    headers: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdHeaders,
    body: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdBody,
    response: {
      200: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdResponse200,
      400: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdResponse400,
      401: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdResponse401,
      403: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdResponse403,
      404: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdResponse404,
      412: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdResponse412,
      429: BulkjobsModel.patchBulkjobsV4DeviceUploadsByJobIdResponse429,
    },
    detail: {
      tags: ['Bulk jobs'],
      summary: 'Updates bulk upload job status',
      description:
        'Updates bulk upload status. In case current status is pending or ongoing, user can perform action `cancel`,\nwhich cancels the bulk upload processes of the job that are still in the pending state.\nIn case current status is completed, failed or cancelled, user can perform action `acknowledged`\nwhich can be used to mark the job acknowledged.\n',
      operationId: 'patchBulkjobsV4DeviceUploadsByJobId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/bulkjobs/v4/deviceUploads/:jobId/results', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsParams,
    query: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsQuery,
    headers: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsHeaders,
    response: {
      200: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsResponse200,
      400: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsResponse400,
      401: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsResponse401,
      403: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsResponse403,
      404: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsResponse404,
      429: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdResultsResponse429,
    },
    detail: {
      tags: ['Bulk jobs'],
      summary: 'Gets bulk upload results',
      description: 'Gets bulk upload results\n',
      operationId: 'getBulkjobsV4DeviceUploadsByJobIdResults',
      security: [{ Bearer: [] }],
    },
  })
  .get('/bulkjobs/v4/deviceUploads/:jobId/status', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusParams,
    query: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusQuery,
    headers: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusHeaders,
    response: {
      200: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusResponse200,
      400: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusResponse400,
      401: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusResponse401,
      403: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusResponse403,
      404: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusResponse404,
      429: BulkjobsModel.getBulkjobsV4DeviceUploadsByJobIdStatusResponse429,
    },
    detail: {
      tags: ['Bulk jobs'],
      summary: 'Gets bulk upload status',
      description: 'Gets bulk upload status and progress\n',
      operationId: 'getBulkjobsV4DeviceUploadsByJobIdStatus',
      security: [{ Bearer: [] }],
    },
  })
  .get('/bulkjobs/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: BulkjobsModel.getBulkjobsV4HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Bulk jobs'],
      summary: 'Gets service health',
      operationId: 'getBulkjobsV4Health',
    },
  })
  .get('/bulkjobs/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: BulkjobsModel.getBulkjobsV4VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Bulk jobs'],
      summary: 'Gets service version',
      operationId: 'getBulkjobsV4Version',
    },
  })
