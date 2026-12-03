import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConstraintViolationExceptionSchema,
  DescribeResourcePolicyResponseSchema,
  ResourcePolicySchema,
  ResourcePolicyArnSchema,
  ResourcePolicyContentSchema,
  ResourcePolicyIdSchema,
  ResourcePolicyNotFoundExceptionSchema,
  ResourcePolicySummarySchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DescriberesourcepolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Describeresourcepolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DescribeResourcePolicyResponse: DescribeResourcePolicyResponseSchema,
    ResourcePolicy: ResourcePolicySchema,
    ResourcePolicyArn: ResourcePolicyArnSchema,
    ResourcePolicyContent: ResourcePolicyContentSchema,
    ResourcePolicyId: ResourcePolicyIdSchema,
    ResourcePolicyNotFoundException: ResourcePolicyNotFoundExceptionSchema,
    ResourcePolicySummary: ResourcePolicySummarySchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsorganizationsv20161128DescriberesourcepolicyModel.DescribeResourcePolicyHeaders,
    response: {
      200: 'DescribeResourcePolicyResponse',
      480: 'AccessDeniedException',
      481: 'ServiceException',
      482: 'UnsupportedAPIEndpointException',
      483: 'TooManyRequestsException',
      484: 'AWSOrganizationsNotInUseException',
      485: 'ResourcePolicyNotFoundException',
      486: 'ConstraintViolationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves information about a resource policy.</p> <p>You can only call this operation from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      operationId: 'DescribeResourcePolicy',
    },
  })
