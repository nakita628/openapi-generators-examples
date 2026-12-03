import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetGroupMembershipIdRequestSchema,
  GetGroupMembershipIdResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  MemberIdSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreGetgroupmembershipidModel } from './model'

export const xAmzTargetAwsidentitystoreGetgroupmembershipid = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetGroupMembershipIdRequest: GetGroupMembershipIdRequestSchema,
    GetGroupMembershipIdResponse: GetGroupMembershipIdResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    MemberId: MemberIdSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreGetgroupmembershipidModel.GetGroupMembershipIdHeaders,
    body: 'GetGroupMembershipIdRequest',
    response: {
      200: 'GetGroupMembershipIdResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the <code>MembershipId</code> in an identity store.',
      operationId: 'GetGroupMembershipId',
    },
  })
