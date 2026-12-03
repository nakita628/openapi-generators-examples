import { Elysia } from 'elysia'
import {
  DefaultWorkflowEngineParameterSchema,
  ErrorResponseSchema,
  ServiceInfoSchema,
  WorkflowEngineVersionSchema,
  WorkflowTypeVersionSchema,
} from '../../components/schemas'
import { ServiceInfoModel } from './model'

export const serviceInfo = new Elysia()
  .model({
    DefaultWorkflowEngineParameter: DefaultWorkflowEngineParameterSchema,
    ErrorResponse: ErrorResponseSchema,
    ServiceInfo: ServiceInfoSchema,
    WorkflowEngineVersion: WorkflowEngineVersionSchema,
    WorkflowTypeVersion: WorkflowTypeVersionSchema,
  })
  .get('/service-info', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ServiceInfo',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Service Info'],
      summary: 'GetServiceInfo',
      description:
        'Includes information related, but not limited to, the workflow descriptor formats, versions supported, the WES API versions supported, and information about general service availability and access.',
      operationId: 'GetServiceInfo',
    },
  })
