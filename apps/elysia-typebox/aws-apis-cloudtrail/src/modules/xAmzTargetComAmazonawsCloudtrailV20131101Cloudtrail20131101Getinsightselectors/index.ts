import { Elysia } from 'elysia'
import {
  CloudTrailARNInvalidExceptionSchema,
  GetInsightSelectorsRequestSchema,
  GetInsightSelectorsResponseSchema,
  InsightNotEnabledExceptionSchema,
  InsightSelectorSchema,
  InsightSelectorsSchema,
  InsightTypeSchema,
  InvalidTrailNameExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GetinsightselectorsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Getinsightselectors =
  new Elysia()
    .model({
      CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
      GetInsightSelectorsRequest: GetInsightSelectorsRequestSchema,
      GetInsightSelectorsResponse: GetInsightSelectorsResponseSchema,
      InsightNotEnabledException: InsightNotEnabledExceptionSchema,
      InsightSelector: InsightSelectorSchema,
      InsightSelectors: InsightSelectorsSchema,
      InsightType: InsightTypeSchema,
      InvalidTrailNameException: InvalidTrailNameExceptionSchema,
      NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      String: StringSchema,
      TrailNotFoundException: TrailNotFoundExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetInsightSelectors',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GetinsightselectorsModel.GetInsightSelectorsHeaders,
        body: 'GetInsightSelectorsRequest',
        response: {
          200: 'GetInsightSelectorsResponse',
          480: 'TrailNotFoundException',
          481: 'InvalidTrailNameException',
          482: 'CloudTrailARNInvalidException',
          483: 'UnsupportedOperationException',
          484: 'OperationNotPermittedException',
          485: 'InsightNotEnabledException',
          486: 'NoManagementAccountSLRExistsException',
        },
        detail: {
          tags: [],
          description:
            '<p>Describes the settings for the Insights event selectors that you configured for your trail. <code>GetInsightSelectors</code> shows if CloudTrail Insights event logging is enabled on the trail, and if it is, which insight types are enabled. If you run <code>GetInsightSelectors</code> on a trail that does not have Insights events enabled, the operation throws the exception <code>InsightNotEnabledException</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-insights-events-with-cloudtrail.html">Logging CloudTrail Insights Events for Trails </a> in the <i>CloudTrail User Guide</i>.</p>',
          operationId: 'GetInsightSelectors',
        },
      },
    )
