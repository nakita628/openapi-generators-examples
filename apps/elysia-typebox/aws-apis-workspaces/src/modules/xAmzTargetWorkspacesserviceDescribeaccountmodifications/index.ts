import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountModificationSchema,
  AccountModificationListSchema,
  DedicatedTenancyManagementCidrRangeSchema,
  DedicatedTenancyModificationStateEnumSchema,
  DedicatedTenancySupportResultEnumSchema,
  DescribeAccountModificationsRequestSchema,
  DescribeAccountModificationsResultSchema,
  DescriptionSchema,
  PaginationTokenSchema,
  TimestampSchema,
  WorkspaceErrorCodeSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeaccountmodificationsModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeaccountmodifications = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountModification: AccountModificationSchema,
    AccountModificationList: AccountModificationListSchema,
    DedicatedTenancyManagementCidrRange: DedicatedTenancyManagementCidrRangeSchema,
    DedicatedTenancyModificationStateEnum: DedicatedTenancyModificationStateEnumSchema,
    DedicatedTenancySupportResultEnum: DedicatedTenancySupportResultEnumSchema,
    DescribeAccountModificationsRequest: DescribeAccountModificationsRequestSchema,
    DescribeAccountModificationsResult: DescribeAccountModificationsResultSchema,
    Description: DescriptionSchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
    WorkspaceErrorCode: WorkspaceErrorCodeSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceDescribeaccountmodificationsModel.DescribeAccountModificationsHeaders,
      body: 'DescribeAccountModificationsRequest',
      response: { 200: 'DescribeAccountModificationsResult', 480: 'AccessDeniedException' },
      detail: {
        tags: [],
        description:
          'Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account.',
        operationId: 'DescribeAccountModifications',
      },
    },
  )
