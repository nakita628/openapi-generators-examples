import { Elysia } from 'elysia'
import {
  AuthErrorSchema,
  ErrorSchema,
  LimitsSchema,
  SystemInfoSchema,
} from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({
    AuthError: AuthErrorSchema,
    Error: ErrorSchema,
    Limits: LimitsSchema,
    SystemInfo: SystemInfoSchema,
  })
  .get('/system/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfo', 500: 'Error' },
    detail: {
      tags: ['System'],
      summary: 'Get system information',
      description:
        'This operation retrieves information about the running registry system, such as the version\nof the software and when it was built.',
      operationId: 'getSystemInfo',
    },
  })
  .get('/system/limits', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Limits', 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['System'],
      summary: 'Get resource limits information',
      description:
        'This operation retrieves the list of limitations on used resources, that are applied on the current instance of Registry.',
      operationId: 'getResourceLimits',
    },
  })
