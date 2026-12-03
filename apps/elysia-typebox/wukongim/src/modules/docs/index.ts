import { Elysia, t } from 'elysia'
import { ErrorResponseSchema } from '../../components/schemas'
import { DocsModel } from './model'

export const docs = new Elysia()
  .model({ ErrorResponse: ErrorResponseSchema })
  .get('/docs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 403: 'ErrorResponse' },
    detail: {
      tags: ['Documentation'],
      summary: 'API Documentation',
      description:
        'Swagger UI interface for API documentation (available in development mode only)',
      operationId: 'getDocs',
    },
  })
  .get('/docs/openapi.json', () => { throw new Error('Not implemented') }, {
    response: { 200: DocsModel.getDocsOpenapiJsonResponse200, 403: 'ErrorResponse' },
    detail: {
      tags: ['Documentation'],
      summary: 'OpenAPI Specification',
      description: 'Get the OpenAPI 3.0 specification file',
      operationId: 'getDocsOpenapi.json',
    },
  })
  .get('/docs/health', () => { throw new Error('Not implemented') }, {
    response: { 200: DocsModel.getDocsHealthResponse200 },
    detail: {
      tags: ['Documentation'],
      summary: 'Documentation Service Health',
      description: 'Health check for the documentation service',
      operationId: 'getDocsHealth',
    },
  })
