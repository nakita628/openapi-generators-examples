import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ExportUsersRequestSchema,
  ExportUsersResponseSchema,
} from '../../components/schemas'
import { ExportModel } from './model'

export const exportModule = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ExportUsersRequest: ExportUsersRequestSchema,
    ExportUsersResponse: ExportUsersResponseSchema,
  })
  .post('/export/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportUsersRequest',
    response: { 201: 'ExportUsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Export users',
      description: 'Exports user profile, reactions and messages for list of given users',
      operationId: 'ExportUser',
    },
  })
