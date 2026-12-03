import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeTrustedAdvisorCheckResultRequestSchema,
  DescribeTrustedAdvisorCheckResultResponseSchema,
  DoubleSchema,
  InternalServerErrorSchema,
  LongSchema,
  StringSchema,
  StringListSchema,
  TrustedAdvisorCategorySpecificSummarySchema,
  TrustedAdvisorCheckResultSchema,
  TrustedAdvisorCostOptimizingSummarySchema,
  TrustedAdvisorResourceDetailSchema,
  TrustedAdvisorResourceDetailListSchema,
  TrustedAdvisorResourcesSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAwssupport20130415DescribetrustedadvisorcheckresultModel } from './model'

export const xAmzTargetAwssupport20130415Describetrustedadvisorcheckresult = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeTrustedAdvisorCheckResultRequest: DescribeTrustedAdvisorCheckResultRequestSchema,
    DescribeTrustedAdvisorCheckResultResponse: DescribeTrustedAdvisorCheckResultResponseSchema,
    Double: DoubleSchema,
    InternalServerError: InternalServerErrorSchema,
    Long: LongSchema,
    String: StringSchema,
    StringList: StringListSchema,
    TrustedAdvisorCategorySpecificSummary: TrustedAdvisorCategorySpecificSummarySchema,
    TrustedAdvisorCheckResult: TrustedAdvisorCheckResultSchema,
    TrustedAdvisorCostOptimizingSummary: TrustedAdvisorCostOptimizingSummarySchema,
    TrustedAdvisorResourceDetail: TrustedAdvisorResourceDetailSchema,
    TrustedAdvisorResourceDetailList: TrustedAdvisorResourceDetailListSchema,
    TrustedAdvisorResourcesSummary: TrustedAdvisorResourcesSummarySchema,
  })
  .post(
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssupport20130415DescribetrustedadvisorcheckresultModel.DescribeTrustedAdvisorCheckResultHeaders,
      body: 'DescribeTrustedAdvisorCheckResultRequest',
      response: { 200: 'DescribeTrustedAdvisorCheckResultResponse', 480: 'InternalServerError' },
      detail: {
        tags: [],
        description:
          '<p>Returns the results of the Trusted Advisor check that has the specified check ID. You can get the check IDs by calling the <a>DescribeTrustedAdvisorChecks</a> operation.</p> <p>The response contains a <a>TrustedAdvisorCheckResult</a> object, which contains these three objects:</p> <ul> <li> <p> <a>TrustedAdvisorCategorySpecificSummary</a> </p> </li> <li> <p> <a>TrustedAdvisorResourceDetail</a> </p> </li> <li> <p> <a>TrustedAdvisorResourcesSummary</a> </p> </li> </ul> <p>In addition, the response contains these fields:</p> <ul> <li> <p> <b>status</b> - The alert status of the check can be <code>ok</code> (green), <code>warning</code> (yellow), <code>error</code> (red), or <code>not_available</code>.</p> </li> <li> <p> <b>timestamp</b> - The time of the last refresh of the check.</p> </li> <li> <p> <b>checkId</b> - The unique identifier for the check.</p> </li> </ul> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
        operationId: 'DescribeTrustedAdvisorCheckResult',
      },
    },
  )
