import { Elysia } from 'elysia'
import { ApiResponseSchema, VersionInfoSchema } from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, VersionInfo: VersionInfoSchema })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'VersionInfo',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['maintenance'],
      summary: 'Get version details',
      description:
        'Returns version details such as the version number, build date, commit hash and enabled features',
      operationId: 'get_version',
    },
  })
