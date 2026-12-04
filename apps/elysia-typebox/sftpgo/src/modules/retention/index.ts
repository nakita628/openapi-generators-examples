import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  FolderRetentionSchema,
  RetentionCheckSchema,
} from '../../components/schemas'
import { RetentionModel } from './model'

export const retention = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    FolderRetention: FolderRetentionSchema,
    RetentionCheck: RetentionCheckSchema,
  })
  .get('/retention/users/checks', () => { throw new Error('Not implemented') }, {
    response: {
      200: RetentionModel.get_users_retention_checksResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['data retention'],
      summary: 'Get retention checks',
      description: 'Returns the active retention checks',
      operationId: 'get_users_retention_checks',
    },
  })
