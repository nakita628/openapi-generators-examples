import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  BooleanSchema,
  DeleteObservabilityConfigurationRequestSchema,
  DeleteObservabilityConfigurationResponseSchema,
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
import { XAmzTargetApprunnerDeleteobservabilityconfigurationModel } from './model'

export const xAmzTargetApprunnerDeleteobservabilityconfiguration = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    Boolean: BooleanSchema,
    DeleteObservabilityConfigurationRequest: DeleteObservabilityConfigurationRequestSchema,
    DeleteObservabilityConfigurationResponse: DeleteObservabilityConfigurationResponseSchema,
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
  .post('/#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetApprunnerDeleteobservabilityconfigurationModel.DeleteObservabilityConfigurationHeaders,
    body: 'DeleteObservabilityConfigurationRequest',
    response: {
      200: 'DeleteObservabilityConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Delete an App Runner observability configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services.",
      operationId: 'DeleteObservabilityConfiguration',
    },
  })
