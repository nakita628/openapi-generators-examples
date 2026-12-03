import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  BooleanSchema,
  DescribeObservabilityConfigurationRequestSchema,
  DescribeObservabilityConfigurationResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ObservabilityConfigurationSchema,
  ObservabilityConfigurationNameSchema,
  ObservabilityConfigurationStatusSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  TraceConfigurationSchema,
  TracingVendorSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDescribeobservabilityconfigurationModel } from './model'

export const xAmzTargetApprunnerDescribeobservabilityconfiguration = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    Boolean: BooleanSchema,
    DescribeObservabilityConfigurationRequest: DescribeObservabilityConfigurationRequestSchema,
    DescribeObservabilityConfigurationResponse: DescribeObservabilityConfigurationResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ObservabilityConfiguration: ObservabilityConfigurationSchema,
    ObservabilityConfigurationName: ObservabilityConfigurationNameSchema,
    ObservabilityConfigurationStatus: ObservabilityConfigurationStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    TraceConfiguration: TraceConfigurationSchema,
    TracingVendor: TracingVendorSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetApprunnerDescribeobservabilityconfigurationModel.DescribeObservabilityConfigurationHeaders,
    body: 'DescribeObservabilityConfigurationRequest',
    response: {
      200: 'DescribeObservabilityConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Return a full description of an App Runner observability configuration resource.',
      operationId: 'DescribeObservabilityConfiguration',
    },
  })
