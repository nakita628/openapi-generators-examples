import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeTrustedAdvisorCheckSummariesRequestSchema,
  DescribeTrustedAdvisorCheckSummariesResponseSchema,
  DoubleSchema,
  InternalServerErrorSchema,
  LongSchema,
  StringSchema,
  StringListSchema,
  TrustedAdvisorCategorySpecificSummarySchema,
  TrustedAdvisorCheckSummarySchema,
  TrustedAdvisorCheckSummaryListSchema,
  TrustedAdvisorCostOptimizingSummarySchema,
  TrustedAdvisorResourcesSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAwssupport20130415DescribetrustedadvisorchecksummariesModel } from './model'

export const xAmzTargetAwssupport20130415Describetrustedadvisorchecksummaries = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeTrustedAdvisorCheckSummariesRequest: DescribeTrustedAdvisorCheckSummariesRequestSchema,
    DescribeTrustedAdvisorCheckSummariesResponse:
      DescribeTrustedAdvisorCheckSummariesResponseSchema,
    Double: DoubleSchema,
    InternalServerError: InternalServerErrorSchema,
    Long: LongSchema,
    String: StringSchema,
    StringList: StringListSchema,
    TrustedAdvisorCategorySpecificSummary: TrustedAdvisorCategorySpecificSummarySchema,
    TrustedAdvisorCheckSummary: TrustedAdvisorCheckSummarySchema,
    TrustedAdvisorCheckSummaryList: TrustedAdvisorCheckSummaryListSchema,
    TrustedAdvisorCostOptimizingSummary: TrustedAdvisorCostOptimizingSummarySchema,
    TrustedAdvisorResourcesSummary: TrustedAdvisorResourcesSummarySchema,
  })
  .post(
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssupport20130415DescribetrustedadvisorchecksummariesModel.DescribeTrustedAdvisorCheckSummariesHeaders,
      body: 'DescribeTrustedAdvisorCheckSummariesRequest',
      response: { 200: 'DescribeTrustedAdvisorCheckSummariesResponse', 480: 'InternalServerError' },
      detail: {
        tags: [],
        description:
          '<p>Returns the results for the Trusted Advisor check summaries for the check IDs that you specified. You can get the check IDs by calling the <a>DescribeTrustedAdvisorChecks</a> operation.</p> <p>The response contains an array of <a>TrustedAdvisorCheckSummary</a> objects.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
        operationId: 'DescribeTrustedAdvisorCheckSummaries',
      },
    },
  )
