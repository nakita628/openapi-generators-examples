import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  GenericArnSchema,
  InvalidInputExceptionSchema,
  ListTargetsForPolicyRequestSchema,
  ListTargetsForPolicyResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PolicyIdSchema,
  PolicyNotFoundExceptionSchema,
  PolicyTargetIdSchema,
  PolicyTargetSummarySchema,
  PolicyTargetsSchema,
  ServiceExceptionSchema,
  TargetNameSchema,
  TargetTypeSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListtargetsforpolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listtargetsforpolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    GenericArn: GenericArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTargetsForPolicyRequest: ListTargetsForPolicyRequestSchema,
    ListTargetsForPolicyResponse: ListTargetsForPolicyResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    PolicyId: PolicyIdSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
    PolicyTargetId: PolicyTargetIdSchema,
    PolicyTargetSummary: PolicyTargetSummarySchema,
    PolicyTargets: PolicyTargetsSchema,
    ServiceException: ServiceExceptionSchema,
    TargetName: TargetNameSchema,
    TargetType: TargetTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsorganizationsv20161128ListtargetsforpolicyModel.ListTargetsForPolicyQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListtargetsforpolicyModel.ListTargetsForPolicyHeaders,
      body: 'ListTargetsForPolicyRequest',
      response: {
        200: 'ListTargetsForPolicyResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'InvalidInputException',
        483: 'PolicyNotFoundException',
        484: 'ServiceException',
        485: 'TooManyRequestsException',
        486: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          "<p>Lists all the roots, organizational units (OUs), and accounts that the specified policy is attached to.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListTargetsForPolicy',
      },
    },
  )
