import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GroupIdsSchema,
  GroupMembershipExistenceResultSchema,
  GroupMembershipExistenceResultsSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  IsMemberInGroupsRequestSchema,
  IsMemberInGroupsResponseSchema,
  MemberIdSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  SensitiveBooleanTypeSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreIsmemberingroupsModel } from './model'

export const xAmzTargetAwsidentitystoreIsmemberingroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GroupIds: GroupIdsSchema,
    GroupMembershipExistenceResult: GroupMembershipExistenceResultSchema,
    GroupMembershipExistenceResults: GroupMembershipExistenceResultsSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    IsMemberInGroupsRequest: IsMemberInGroupsRequestSchema,
    IsMemberInGroupsResponse: IsMemberInGroupsResponseSchema,
    MemberId: MemberIdSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SensitiveBooleanType: SensitiveBooleanTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreIsmemberingroupsModel.IsMemberInGroupsHeaders,
    body: 'IsMemberInGroupsRequest',
    response: {
      200: 'IsMemberInGroupsResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "Checks the user's membership in all requested groups and returns if the member exists in all queried groups.",
      operationId: 'IsMemberInGroups',
    },
  })
