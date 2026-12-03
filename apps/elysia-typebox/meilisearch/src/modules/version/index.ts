import { Elysia } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  ResponseErrorSchema,
  VersionResponseSchema,
} from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    ResponseError: ResponseErrorSchema,
    VersionResponse: VersionResponseSchema,
  })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionResponse', 401: 'ResponseError' },
    detail: {
      tags: ['Version'],
      summary: 'Get version',
      description: 'Current version of Meilisearch.',
      operationId: 'get_version',
      security: [{ Bearer: ['version', '*'] }],
    },
  })
