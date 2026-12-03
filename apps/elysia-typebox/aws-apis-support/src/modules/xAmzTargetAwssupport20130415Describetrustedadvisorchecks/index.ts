import { Elysia } from 'elysia'
import {
  DescribeTrustedAdvisorChecksRequestSchema,
  DescribeTrustedAdvisorChecksResponseSchema,
  InternalServerErrorSchema,
  StringSchema,
  StringListSchema,
  TrustedAdvisorCheckDescriptionSchema,
  TrustedAdvisorCheckListSchema,
} from '../../components/schemas'
import { XAmzTargetAwssupport20130415DescribetrustedadvisorchecksModel } from './model'

export const xAmzTargetAwssupport20130415Describetrustedadvisorchecks = new Elysia()
  .model({
    DescribeTrustedAdvisorChecksRequest: DescribeTrustedAdvisorChecksRequestSchema,
    DescribeTrustedAdvisorChecksResponse: DescribeTrustedAdvisorChecksResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    String: StringSchema,
    StringList: StringListSchema,
    TrustedAdvisorCheckDescription: TrustedAdvisorCheckDescriptionSchema,
    TrustedAdvisorCheckList: TrustedAdvisorCheckListSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssupport20130415DescribetrustedadvisorchecksModel.DescribeTrustedAdvisorChecksHeaders,
      body: 'DescribeTrustedAdvisorChecksRequest',
      response: { 200: 'DescribeTrustedAdvisorChecksResponse', 480: 'InternalServerError' },
      detail: {
        tags: [],
        description:
          '<p>Returns information about all available Trusted Advisor checks, including the name, ID, category, description, and metadata. You must specify a language code.</p> <p>The response contains a <a>TrustedAdvisorCheckDescription</a> object for each check. You must set the Amazon Web Services Region to us-east-1.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> <li> <p>The names and descriptions for Trusted Advisor checks are subject to change. We recommend that you specify the check ID in your code to uniquely identify a check.</p> </li> </ul> </note> <p>To call the Trusted Advisor operations in the Amazon Web Services Support API, you must use the US East (N. Virginia) endpoint. Currently, the US West (Oregon) and Europe (Ireland) endpoints don\'t support the Trusted Advisor operations. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/about-support-api.html#endpoint">About the Amazon Web Services Support API</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
        operationId: 'DescribeTrustedAdvisorChecks',
      },
    },
  )
