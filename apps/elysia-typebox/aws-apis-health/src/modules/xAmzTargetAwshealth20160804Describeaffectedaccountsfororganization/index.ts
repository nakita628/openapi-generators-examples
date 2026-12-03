import { Elysia } from 'elysia'
import {
  DescribeAffectedAccountsForOrganizationRequestSchema,
  DescribeAffectedAccountsForOrganizationResponseSchema,
  InvalidPaginationTokenSchema,
  AccountIdSchema,
  AffectedAccountsListSchema,
  EventArnSchema,
  EventScopeCodeSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwshealth20160804DescribeaffectedaccountsfororganizationModel } from './model'

export const xAmzTargetAwshealth20160804Describeaffectedaccountsfororganization = new Elysia()
  .model({
    DescribeAffectedAccountsForOrganizationRequest:
      DescribeAffectedAccountsForOrganizationRequestSchema,
    DescribeAffectedAccountsForOrganizationResponse:
      DescribeAffectedAccountsForOrganizationResponseSchema,
    InvalidPaginationToken: InvalidPaginationTokenSchema,
    AccountId: AccountIdSchema,
    AffectedAccountsList: AffectedAccountsListSchema,
    EventArn: EventArnSchema,
    EventScopeCode: EventScopeCodeSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwshealth20160804DescribeaffectedaccountsfororganizationModel.DescribeAffectedAccountsForOrganizationQuery,
      headers:
        XAmzTargetAwshealth20160804DescribeaffectedaccountsfororganizationModel.DescribeAffectedAccountsForOrganizationHeaders,
      body: 'DescribeAffectedAccountsForOrganizationRequest',
      response: {
        200: 'DescribeAffectedAccountsForOrganizationResponse',
        480: 'InvalidPaginationToken',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of accounts in the organization from Organizations that are affected by the provided event. For more information about the different types of Health events, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a>. </p> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
        operationId: 'DescribeAffectedAccountsForOrganization',
      },
    },
  )
