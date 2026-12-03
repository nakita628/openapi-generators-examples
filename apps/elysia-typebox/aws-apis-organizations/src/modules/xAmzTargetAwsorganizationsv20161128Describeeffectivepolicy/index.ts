import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConstraintViolationExceptionSchema,
  DescribeEffectivePolicyRequestSchema,
  DescribeEffectivePolicyResponseSchema,
  EffectivePolicySchema,
  EffectivePolicyNotFoundExceptionSchema,
  EffectivePolicyTypeSchema,
  InvalidInputExceptionSchema,
  PolicyContentSchema,
  PolicyTargetIdSchema,
  ServiceExceptionSchema,
  TargetNotFoundExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DescribeeffectivepolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Describeeffectivepolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DescribeEffectivePolicyRequest: DescribeEffectivePolicyRequestSchema,
    DescribeEffectivePolicyResponse: DescribeEffectivePolicyResponseSchema,
    EffectivePolicy: EffectivePolicySchema,
    EffectivePolicyNotFoundException: EffectivePolicyNotFoundExceptionSchema,
    EffectivePolicyType: EffectivePolicyTypeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    PolicyContent: PolicyContentSchema,
    PolicyTargetId: PolicyTargetIdSchema,
    ServiceException: ServiceExceptionSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128DescribeeffectivepolicyModel.DescribeEffectivePolicyHeaders,
      body: 'DescribeEffectivePolicyRequest',
      response: {
        200: 'DescribeEffectivePolicyResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'ConstraintViolationException',
        483: 'ServiceException',
        484: 'TooManyRequestsException',
        485: 'TargetNotFoundException',
        486: 'EffectivePolicyNotFoundException',
        487: 'InvalidInputException',
        488: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the contents of the effective policy for specified policy type and account. The effective policy is the aggregation of any policies of the specified type that the account inherits, plus any policy of that type that is directly attached to the account.</p> <p>This operation applies only to policy types <i>other</i> than service control policies (SCPs).</p> <p>For more information about policy inheritance, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies-inheritance.html">How Policy Inheritance Works</a> in the <i>Organizations User Guide</i>.</p> <p>This operation can be called only from the organization\'s management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>',
        operationId: 'DescribeEffectivePolicy',
      },
    },
  )
