import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountArnSchema,
  AccountIdSchema,
  ConcurrentModificationExceptionSchema,
  DescribeOrganizationResponseSchema,
  EmailSchema,
  OrganizationSchema,
  OrganizationArnSchema,
  OrganizationFeatureSetSchema,
  OrganizationIdSchema,
  PolicyTypeSchema,
  PolicyTypeStatusSchema,
  PolicyTypeSummarySchema,
  PolicyTypesSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DescribeorganizationModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Describeorganization = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountArn: AccountArnSchema,
    AccountId: AccountIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DescribeOrganizationResponse: DescribeOrganizationResponseSchema,
    Email: EmailSchema,
    Organization: OrganizationSchema,
    OrganizationArn: OrganizationArnSchema,
    OrganizationFeatureSet: OrganizationFeatureSetSchema,
    OrganizationId: OrganizationIdSchema,
    PolicyType: PolicyTypeSchema,
    PolicyTypeStatus: PolicyTypeStatusSchema,
    PolicyTypeSummary: PolicyTypeSummarySchema,
    PolicyTypes: PolicyTypesSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsorganizationsv20161128DescribeorganizationModel.DescribeOrganizationHeaders,
    response: {
      200: 'DescribeOrganizationResponse',
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'ConcurrentModificationException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves information about the organization that the user's account belongs to.</p> <p>This operation can be called from any account in the organization.</p> <note> <p>Even if a policy type is shown as available in the organization, you can disable it separately at the root level with <a>DisablePolicyType</a>. Use <a>ListRoots</a> to see the status of policy types for a specified root.</p> </note>",
      operationId: 'DescribeOrganization',
    },
  })
