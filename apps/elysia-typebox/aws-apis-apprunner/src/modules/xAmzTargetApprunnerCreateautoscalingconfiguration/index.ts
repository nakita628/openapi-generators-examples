import { Elysia } from 'elysia'
import {
  ASConfigMaxConcurrencySchema,
  ASConfigMaxSizeSchema,
  ASConfigMinSizeSchema,
  AppRunnerResourceArnSchema,
  AutoScalingConfigurationSchema,
  AutoScalingConfigurationNameSchema,
  AutoScalingConfigurationStatusSchema,
  BooleanSchema,
  CreateAutoScalingConfigurationRequestSchema,
  CreateAutoScalingConfigurationResponseSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerCreateautoscalingconfigurationModel } from './model'

export const xAmzTargetApprunnerCreateautoscalingconfiguration = new Elysia()
  .model({
    ASConfigMaxConcurrency: ASConfigMaxConcurrencySchema,
    ASConfigMaxSize: ASConfigMaxSizeSchema,
    ASConfigMinSize: ASConfigMinSizeSchema,
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    AutoScalingConfiguration: AutoScalingConfigurationSchema,
    AutoScalingConfigurationName: AutoScalingConfigurationNameSchema,
    AutoScalingConfigurationStatus: AutoScalingConfigurationStatusSchema,
    Boolean: BooleanSchema,
    CreateAutoScalingConfigurationRequest: CreateAutoScalingConfigurationRequestSchema,
    CreateAutoScalingConfigurationResponse: CreateAutoScalingConfigurationResponseSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetApprunnerCreateautoscalingconfigurationModel.CreateAutoScalingConfigurationHeaders,
    body: 'CreateAutoScalingConfigurationRequest',
    response: {
      200: 'CreateAutoScalingConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Create an App Runner automatic scaling configuration resource. App Runner requires this resource when you create or update App Runner services and you require non-default auto scaling settings. You can share an auto scaling configuration across multiple services.</p> <p>Create multiple revisions of a configuration by calling this action multiple times using the same <code>AutoScalingConfigurationName</code>. The call returns incremental <code>AutoScalingConfigurationRevision</code> values. When you create a service and configure an auto scaling configuration resource, the service uses the latest active revision of the auto scaling configuration by default. You can optionally configure the service to use a specific revision.</p> <p>Configure a higher <code>MinSize</code> to increase the spread of your App Runner service over more Availability Zones in the Amazon Web Services Region. The tradeoff is a higher minimal cost.</p> <p>Configure a lower <code>MaxSize</code> to control your cost. The tradeoff is lower responsiveness during peak demand.</p>',
      operationId: 'CreateAutoScalingConfiguration',
    },
  })
