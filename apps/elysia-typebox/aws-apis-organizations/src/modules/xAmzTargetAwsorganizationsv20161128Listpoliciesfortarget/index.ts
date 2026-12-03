import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AwsManagedPolicySchema,
  InvalidInputExceptionSchema,
  ListPoliciesForTargetRequestSchema,
  ListPoliciesForTargetResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PoliciesSchema,
  PolicyArnSchema,
  PolicyDescriptionSchema,
  PolicyIdSchema,
  PolicyNameSchema,
  PolicySummarySchema,
  PolicyTargetIdSchema,
  PolicyTypeSchema,
  ServiceExceptionSchema,
  TargetNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListpoliciesfortargetModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listpoliciesfortarget = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsManagedPolicy: AwsManagedPolicySchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListPoliciesForTargetRequest: ListPoliciesForTargetRequestSchema,
    ListPoliciesForTargetResponse: ListPoliciesForTargetResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Policies: PoliciesSchema,
    PolicyArn: PolicyArnSchema,
    PolicyDescription: PolicyDescriptionSchema,
    PolicyId: PolicyIdSchema,
    PolicyName: PolicyNameSchema,
    PolicySummary: PolicySummarySchema,
    PolicyTargetId: PolicyTargetIdSchema,
    PolicyType: PolicyTypeSchema,
    ServiceException: ServiceExceptionSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListpoliciesfortargetModel.ListPoliciesForTargetQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListpoliciesfortargetModel.ListPoliciesForTargetHeaders,
      body: 'ListPoliciesForTargetRequest',
      response: {
        200: 'ListPoliciesForTargetResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'InvalidInputException',
        483: 'ServiceException',
        484: 'TargetNotFoundException',
        485: 'TooManyRequestsException',
        486: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          "<p>Lists the policies that are directly attached to the specified target root, organizational unit (OU), or account. You must specify the policy type that you want included in the returned list.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListPoliciesForTarget',
      },
    },
  )
