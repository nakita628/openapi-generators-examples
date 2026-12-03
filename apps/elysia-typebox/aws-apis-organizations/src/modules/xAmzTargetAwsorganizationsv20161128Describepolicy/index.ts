import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AwsManagedPolicySchema,
  DescribePolicyRequestSchema,
  DescribePolicyResponseSchema,
  InvalidInputExceptionSchema,
  PolicySchema,
  PolicyArnSchema,
  PolicyContentSchema,
  PolicyDescriptionSchema,
  PolicyIdSchema,
  PolicyNameSchema,
  PolicyNotFoundExceptionSchema,
  PolicySummarySchema,
  PolicyTypeSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DescribepolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Describepolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsManagedPolicy: AwsManagedPolicySchema,
    DescribePolicyRequest: DescribePolicyRequestSchema,
    DescribePolicyResponse: DescribePolicyResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Policy: PolicySchema,
    PolicyArn: PolicyArnSchema,
    PolicyContent: PolicyContentSchema,
    PolicyDescription: PolicyDescriptionSchema,
    PolicyId: PolicyIdSchema,
    PolicyName: PolicyNameSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
    PolicySummary: PolicySummarySchema,
    PolicyType: PolicyTypeSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128DescribepolicyModel.DescribePolicyHeaders,
    body: 'DescribePolicyRequest',
    response: {
      200: 'DescribePolicyResponse',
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
        "<p>Retrieves information about a policy.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      operationId: 'DescribePolicy',
    },
  })
