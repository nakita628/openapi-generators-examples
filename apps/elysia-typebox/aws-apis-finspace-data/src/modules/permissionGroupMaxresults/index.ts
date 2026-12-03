import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ApplicationPermissionSchema,
  ApplicationPermissionListSchema,
  InternalServerExceptionSchema,
  ListPermissionGroupsResponseSchema,
  PaginationTokenSchema,
  PermissionGroupSchema,
  PermissionGroupDescriptionSchema,
  PermissionGroupIdSchema,
  PermissionGroupListSchema,
  PermissionGroupMembershipStatusSchema,
  PermissionGroupNameSchema,
  ThrottlingExceptionSchema,
  TimestampEpochSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PermissionGroupMaxresultsModel } from './model'

export const permissionGroupMaxresults = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ApplicationPermission: ApplicationPermissionSchema,
    ApplicationPermissionList: ApplicationPermissionListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPermissionGroupsResponse: ListPermissionGroupsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    PermissionGroup: PermissionGroupSchema,
    PermissionGroupDescription: PermissionGroupDescriptionSchema,
    PermissionGroupId: PermissionGroupIdSchema,
    PermissionGroupList: PermissionGroupListSchema,
    PermissionGroupMembershipStatus: PermissionGroupMembershipStatusSchema,
    PermissionGroupName: PermissionGroupNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimestampEpoch: TimestampEpochSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/permission-group#maxResults', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PermissionGroupMaxresultsModel.ListPermissionGroupsQuery,
    headers: PermissionGroupMaxresultsModel.ListPermissionGroupsHeaders,
    response: {
      200: 'ListPermissionGroupsResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists all available permission groups in FinSpace.',
      operationId: 'ListPermissionGroups',
    },
  })
