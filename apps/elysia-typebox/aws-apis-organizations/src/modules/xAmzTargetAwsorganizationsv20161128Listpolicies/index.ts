import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AwsManagedPolicySchema,
  InvalidInputExceptionSchema,
  ListPoliciesRequestSchema,
  ListPoliciesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PoliciesSchema,
  PolicyArnSchema,
  PolicyDescriptionSchema,
  PolicyIdSchema,
  PolicyNameSchema,
  PolicySummarySchema,
  PolicyTypeSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListpoliciesModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listpolicies = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsManagedPolicy: AwsManagedPolicySchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListPoliciesRequest: ListPoliciesRequestSchema,
    ListPoliciesResponse: ListPoliciesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Policies: PoliciesSchema,
    PolicyArn: PolicyArnSchema,
    PolicyDescription: PolicyDescriptionSchema,
    PolicyId: PolicyIdSchema,
    PolicyName: PolicyNameSchema,
    PolicySummary: PolicySummarySchema,
    PolicyType: PolicyTypeSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsorganizationsv20161128ListpoliciesModel.ListPoliciesQuery,
    headers: XAmzTargetAwsorganizationsv20161128ListpoliciesModel.ListPoliciesHeaders,
    body: 'ListPoliciesRequest',
    response: {
      200: 'ListPoliciesResponse',
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'InvalidInputException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
      485: 'UnsupportedAPIEndpointException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves the list of all policies in an organization of a specified type.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      operationId: 'ListPolicies',
    },
  })
