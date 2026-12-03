import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  BooleanSchema,
  CreateObservabilityConfigurationRequestSchema,
  CreateObservabilityConfigurationResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ObservabilityConfigurationSchema,
  ObservabilityConfigurationNameSchema,
  ObservabilityConfigurationStatusSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
  TraceConfigurationSchema,
  TracingVendorSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerCreateobservabilityconfigurationModel } from './model'

export const xAmzTargetApprunnerCreateobservabilityconfiguration = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    Boolean: BooleanSchema,
    CreateObservabilityConfigurationRequest: CreateObservabilityConfigurationRequestSchema,
    CreateObservabilityConfigurationResponse: CreateObservabilityConfigurationResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ObservabilityConfiguration: ObservabilityConfigurationSchema,
    ObservabilityConfigurationName: ObservabilityConfigurationNameSchema,
    ObservabilityConfigurationStatus: ObservabilityConfigurationStatusSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    TraceConfiguration: TraceConfigurationSchema,
    TracingVendor: TracingVendorSchema,
  })
  .post('/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetApprunnerCreateobservabilityconfigurationModel.CreateObservabilityConfigurationHeaders,
    body: 'CreateObservabilityConfigurationRequest',
    response: {
      200: 'CreateObservabilityConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        "<p>Create an App Runner observability configuration resource. App Runner requires this resource when you create or update App Runner services and you want to enable non-default observability features. You can share an observability configuration across multiple services.</p> <p>Create multiple revisions of a configuration by calling this action multiple times using the same <code>ObservabilityConfigurationName</code>. The call returns incremental <code>ObservabilityConfigurationRevision</code> values. When you create a service and configure an observability configuration resource, the service uses the latest active revision of the observability configuration by default. You can optionally configure the service to use a specific revision.</p> <p>The observability configuration resource is designed to configure multiple features (currently one feature, tracing). This action takes optional parameters that describe the configuration of these features (currently one parameter, <code>TraceConfiguration</code>). If you don't specify a feature parameter, App Runner doesn't enable the feature.</p>",
      operationId: 'CreateObservabilityConfiguration',
    },
  })
