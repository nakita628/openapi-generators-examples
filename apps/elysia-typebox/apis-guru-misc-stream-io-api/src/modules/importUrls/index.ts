import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CreateImportURLRequestSchema,
  CreateImportURLResponseSchema,
} from '../../components/schemas'
import { ImportUrlsModel } from './model'

export const importUrls = new Elysia()
  .model({
    APIError: APIErrorSchema,
    CreateImportURLRequest: CreateImportURLRequestSchema,
    CreateImportURLResponse: CreateImportURLResponseSchema,
  })
  .post('/import_urls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateImportURLRequest',
    response: { 201: 'CreateImportURLResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Imports'],
      summary: 'Create import URL',
      description: 'Creates a new import URL',
      operationId: 'CreateImportURL',
    },
  })
