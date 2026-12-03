import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CreateImportRequestSchema,
  CreateImportResponseSchema,
  GetImportResponseSchema,
  ImportTaskSchema,
  ImportTaskHistorySchema,
  ListImportsResponseSchema,
} from '../../components/schemas'
import { ImportsModel } from './model'

export const imports = new Elysia()
  .model({
    APIError: APIErrorSchema,
    CreateImportRequest: CreateImportRequestSchema,
    CreateImportResponse: CreateImportResponseSchema,
    GetImportResponse: GetImportResponseSchema,
    ImportTask: ImportTaskSchema,
    ImportTaskHistory: ImportTaskHistorySchema,
    ListImportsResponse: ListImportsResponseSchema,
  })
  .get('/imports', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListImportsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Imports'],
      summary: 'Get import',
      description: 'Gets an import',
      operationId: 'ListImports',
    },
  })
  .post('/imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateImportRequest',
    response: { 201: 'CreateImportResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Imports'],
      summary: 'Create import',
      description: 'Creates a new import',
      operationId: 'CreateImport',
    },
  })
  .get('/imports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.GetImportParams,
    response: { 200: 'GetImportResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Imports'],
      summary: 'Get import',
      description: 'Gets an import',
      operationId: 'GetImport',
    },
  })
