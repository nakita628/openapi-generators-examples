import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AwsAccountSchema,
  BooleanObjectSchema,
  ConnectionAliasIdSchema,
  ConnectionAliasPermissionSchema,
  ConnectionAliasPermissionsSchema,
  DescribeConnectionAliasPermissionsRequestSchema,
  DescribeConnectionAliasPermissionsResultSchema,
  InvalidParameterValuesExceptionSchema,
  LimitSchema,
  OperationNotSupportedExceptionSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeconnectionaliaspermissionsModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeconnectionaliaspermissions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsAccount: AwsAccountSchema,
    BooleanObject: BooleanObjectSchema,
    ConnectionAliasId: ConnectionAliasIdSchema,
    ConnectionAliasPermission: ConnectionAliasPermissionSchema,
    ConnectionAliasPermissions: ConnectionAliasPermissionsSchema,
    DescribeConnectionAliasPermissionsRequest: DescribeConnectionAliasPermissionsRequestSchema,
    DescribeConnectionAliasPermissionsResult: DescribeConnectionAliasPermissionsResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    Limit: LimitSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceDescribeconnectionaliaspermissionsModel.DescribeConnectionAliasPermissionsHeaders,
      body: 'DescribeConnectionAliasPermissionsRequest',
      response: {
        200: 'DescribeConnectionAliasPermissionsResult',
        480: 'AccessDeniedException',
        481: 'InvalidParameterValuesException',
        482: 'ResourceNotFoundException',
        483: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description:
          'Describes the permissions that the owner of a connection alias has granted to another Amazon Web Services account for the specified connection alias. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
        operationId: 'DescribeConnectionAliasPermissions',
      },
    },
  )
