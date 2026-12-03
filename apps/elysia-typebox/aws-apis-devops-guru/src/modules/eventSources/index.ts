import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonCodeGuruProfilerIntegrationSchema,
  DescribeEventSourcesConfigResponseSchema,
  EventSourceOptInStatusSchema,
  EventSourcesConfigSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateEventSourcesConfigResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { EventSourcesModel } from './model'

export const eventSources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonCodeGuruProfilerIntegration: AmazonCodeGuruProfilerIntegrationSchema,
    DescribeEventSourcesConfigResponse: DescribeEventSourcesConfigResponseSchema,
    EventSourceOptInStatus: EventSourceOptInStatusSchema,
    EventSourcesConfig: EventSourcesConfigSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateEventSourcesConfigResponse: UpdateEventSourcesConfigResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/event-sources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EventSourcesModel.UpdateEventSourcesConfigHeaders,
    body: EventSourcesModel.UpdateEventSourcesConfigBody,
    response: {
      200: 'UpdateEventSourcesConfigResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru.',
      operationId: 'UpdateEventSourcesConfig',
    },
  })
  .post('/event-sources', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EventSourcesModel.DescribeEventSourcesConfigHeaders,
    response: {
      200: 'DescribeEventSourcesConfigResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns the integration status of services that are integrated with DevOps Guru as Consumer via EventBridge. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru.',
      operationId: 'DescribeEventSourcesConfig',
    },
  })
