import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  InvalidInputExceptionSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  ResourcePolicySchema,
  ResourcePolicyArnSchema,
  ResourcePolicyContentSchema,
  ResourcePolicyIdSchema,
  ResourcePolicySummarySchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128PutresourcepolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Putresourcepolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    PutResourcePolicyRequest: PutResourcePolicyRequestSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
    ResourcePolicy: ResourcePolicySchema,
    ResourcePolicyArn: ResourcePolicyArnSchema,
    ResourcePolicyContent: ResourcePolicyContentSchema,
    ResourcePolicyId: ResourcePolicyIdSchema,
    ResourcePolicySummary: ResourcePolicySummarySchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128PutresourcepolicyModel.PutResourcePolicyHeaders,
    body: 'PutResourcePolicyRequest',
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'AccessDeniedException',
      481: 'ServiceException',
      482: 'UnsupportedAPIEndpointException',
      483: 'TooManyRequestsException',
      484: 'ConcurrentModificationException',
      485: 'InvalidInputException',
      486: 'ConstraintViolationException',
      487: 'AWSOrganizationsNotInUseException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates or updates a resource policy.</p> <p>You can only call this operation from the organization's management account.</p>",
      operationId: 'PutResourcePolicy',
    },
  })
