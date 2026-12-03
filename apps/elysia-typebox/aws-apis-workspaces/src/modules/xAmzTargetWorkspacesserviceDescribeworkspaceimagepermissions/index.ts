import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AwsAccountSchema,
  DescribeWorkspaceImagePermissionsRequestSchema,
  DescribeWorkspaceImagePermissionsResultSchema,
  ImagePermissionSchema,
  ImagePermissionsSchema,
  InvalidParameterValuesExceptionSchema,
  LimitSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  WorkspaceImageIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeworkspaceimagepermissionsModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeworkspaceimagepermissions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsAccount: AwsAccountSchema,
    DescribeWorkspaceImagePermissionsRequest: DescribeWorkspaceImagePermissionsRequestSchema,
    DescribeWorkspaceImagePermissionsResult: DescribeWorkspaceImagePermissionsResultSchema,
    ImagePermission: ImagePermissionSchema,
    ImagePermissions: ImagePermissionsSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    Limit: LimitSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    WorkspaceImageId: WorkspaceImageIdSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceDescribeworkspaceimagepermissionsModel.DescribeWorkspaceImagePermissionsHeaders,
      body: 'DescribeWorkspaceImagePermissionsRequest',
      response: {
        200: 'DescribeWorkspaceImagePermissionsResult',
        480: 'ResourceNotFoundException',
        481: 'AccessDeniedException',
        482: 'InvalidParameterValuesException',
      },
      detail: {
        tags: [],
        description:
          'Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image.',
        operationId: 'DescribeWorkspaceImagePermissions',
      },
    },
  )
