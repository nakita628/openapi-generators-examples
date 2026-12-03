import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/scans', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ScansQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Scans'],
      summary: 'Retrieves all scans',
      operationId: 'getApiV1Scans',
      security: [{ api_key: [] }],
    },
  })
  .get('/api/v1/scans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ScansByIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Scans'],
      summary: 'Retrieves a project scan result',
      operationId: 'getApiV1ScansById',
      security: [{ api_key: [] }],
    },
  })
  .get('/api/v1/scans/:id/files/:file_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ScansByIdFilesByFile_idParams,
    query: ApiModel.getApiV1ScansByIdFilesByFile_idQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Scans'],
      summary: 'Retrieves a file object, containing information about dependencies in the file',
      operationId: 'getApiV1ScansByIdFilesByFile_id',
      security: [{ api_key: [] }],
    },
  })
