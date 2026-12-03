import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  BooleanSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListObservabilityConfigurationsRequestSchema,
  ListObservabilityConfigurationsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ObservabilityConfigurationNameSchema,
  ObservabilityConfigurationSummarySchema,
  ObservabilityConfigurationSummaryListSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerListobservabilityconfigurationsModel } from './model'

export const xAmzTargetApprunnerListobservabilityconfigurations = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListObservabilityConfigurationsRequest: ListObservabilityConfigurationsRequestSchema,
    ListObservabilityConfigurationsResponse: ListObservabilityConfigurationsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ObservabilityConfigurationName: ObservabilityConfigurationNameSchema,
    ObservabilityConfigurationSummary: ObservabilityConfigurationSummarySchema,
    ObservabilityConfigurationSummaryList: ObservabilityConfigurationSummaryListSchema,
  })
  .post(
    '/#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetApprunnerListobservabilityconfigurationsModel.ListObservabilityConfigurationsQuery,
      headers:
        XAmzTargetApprunnerListobservabilityconfigurationsModel.ListObservabilityConfigurationsHeaders,
      body: 'ListObservabilityConfigurationsRequest',
      response: {
        200: 'ListObservabilityConfigurationsResponse',
        480: 'InvalidRequestException',
        481: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of active App Runner observability configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name.</p> <p>To retrieve a full description of a particular configuration revision, call and provide one of the ARNs returned by <code>ListObservabilityConfigurations</code>.</p>',
        operationId: 'ListObservabilityConfigurations',
      },
    },
  )
