import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  AutoScalingConfigurationNameSchema,
  AutoScalingConfigurationSummarySchema,
  AutoScalingConfigurationSummaryListSchema,
  BooleanSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAutoScalingConfigurationsRequestSchema,
  ListAutoScalingConfigurationsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerListautoscalingconfigurationsModel } from './model'

export const xAmzTargetApprunnerListautoscalingconfigurations = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    AutoScalingConfigurationName: AutoScalingConfigurationNameSchema,
    AutoScalingConfigurationSummary: AutoScalingConfigurationSummarySchema,
    AutoScalingConfigurationSummaryList: AutoScalingConfigurationSummaryListSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAutoScalingConfigurationsRequest: ListAutoScalingConfigurationsRequestSchema,
    ListAutoScalingConfigurationsResponse: ListAutoScalingConfigurationsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetApprunnerListautoscalingconfigurationsModel.ListAutoScalingConfigurationsQuery,
      headers:
        XAmzTargetApprunnerListautoscalingconfigurationsModel.ListAutoScalingConfigurationsHeaders,
      body: 'ListAutoScalingConfigurationsRequest',
      response: {
        200: 'ListAutoScalingConfigurationsResponse',
        480: 'InvalidRequestException',
        481: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of active App Runner automatic scaling configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name.</p> <p>To retrieve a full description of a particular configuration revision, call and provide one of the ARNs returned by <code>ListAutoScalingConfigurations</code>.</p>',
        operationId: 'ListAutoScalingConfigurations',
      },
    },
  )
