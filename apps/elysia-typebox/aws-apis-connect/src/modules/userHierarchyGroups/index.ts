import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  CreateUserHierarchyGroupResponseSchema,
  DescribeUserHierarchyGroupResponseSchema,
  DuplicateResourceExceptionSchema,
  HierarchyGroupSchema,
  HierarchyGroupIdSchema,
  HierarchyGroupNameSchema,
  HierarchyGroupSummarySchema,
  HierarchyLevelIdSchema,
  HierarchyPathSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { UserHierarchyGroupsModel } from './model'

export const userHierarchyGroups = new Elysia()
  .model({
    ARN: ARNSchema,
    CreateUserHierarchyGroupResponse: CreateUserHierarchyGroupResponseSchema,
    DescribeUserHierarchyGroupResponse: DescribeUserHierarchyGroupResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    HierarchyGroup: HierarchyGroupSchema,
    HierarchyGroupId: HierarchyGroupIdSchema,
    HierarchyGroupName: HierarchyGroupNameSchema,
    HierarchyGroupSummary: HierarchyGroupSummarySchema,
    HierarchyLevelId: HierarchyLevelIdSchema,
    HierarchyPath: HierarchyPathSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .put('/user-hierarchy-groups/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserHierarchyGroupsModel.CreateUserHierarchyGroupParams,
    headers: UserHierarchyGroupsModel.CreateUserHierarchyGroupHeaders,
    body: UserHierarchyGroupsModel.CreateUserHierarchyGroupBody,
    response: {
      200: 'CreateUserHierarchyGroupResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'DuplicateResourceException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Creates a new user hierarchy group.',
      operationId: 'CreateUserHierarchyGroup',
    },
  })
  .get('/user-hierarchy-groups/:InstanceId/:HierarchyGroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserHierarchyGroupsModel.DescribeUserHierarchyGroupParams,
    headers: UserHierarchyGroupsModel.DescribeUserHierarchyGroupHeaders,
    response: {
      200: 'DescribeUserHierarchyGroupResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Describes the specified hierarchy group.',
      operationId: 'DescribeUserHierarchyGroup',
    },
  })
  .delete('/user-hierarchy-groups/:InstanceId/:HierarchyGroupId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserHierarchyGroupsModel.DeleteUserHierarchyGroupParams,
    headers: UserHierarchyGroupsModel.DeleteUserHierarchyGroupHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an existing user hierarchy group. It must not be associated with any agents or have any active child groups.',
      operationId: 'DeleteUserHierarchyGroup',
    },
  })
  .post(
    '/user-hierarchy-groups/:InstanceId/:HierarchyGroupId/name',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserHierarchyGroupsModel.UpdateUserHierarchyGroupNameParams,
      headers: UserHierarchyGroupsModel.UpdateUserHierarchyGroupNameHeaders,
      body: UserHierarchyGroupsModel.UpdateUserHierarchyGroupNameBody,
      response: {
        200: t.Void(),
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'DuplicateResourceException',
        483: 'ResourceNotFoundException',
        484: 'ThrottlingException',
        485: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Updates the name of the user hierarchy group. ',
        operationId: 'UpdateUserHierarchyGroupName',
      },
    },
  )
