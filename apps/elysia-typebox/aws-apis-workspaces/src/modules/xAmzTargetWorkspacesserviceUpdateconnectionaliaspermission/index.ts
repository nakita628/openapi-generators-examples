import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AwsAccountSchema,
  BooleanObjectSchema,
  ConnectionAliasIdSchema,
  ConnectionAliasPermissionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceAssociatedExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateConnectionAliasPermissionRequestSchema,
  UpdateConnectionAliasPermissionResultSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceUpdateconnectionaliaspermissionModel } from './model'

export const xAmzTargetWorkspacesserviceUpdateconnectionaliaspermission = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsAccount: AwsAccountSchema,
    BooleanObject: BooleanObjectSchema,
    ConnectionAliasId: ConnectionAliasIdSchema,
    ConnectionAliasPermission: ConnectionAliasPermissionSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceAssociatedException: ResourceAssociatedExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateConnectionAliasPermissionRequest: UpdateConnectionAliasPermissionRequestSchema,
    UpdateConnectionAliasPermissionResult: UpdateConnectionAliasPermissionResultSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceUpdateconnectionaliaspermissionModel.UpdateConnectionAliasPermissionHeaders,
      body: 'UpdateConnectionAliasPermissionRequest',
      response: {
        200: 'UpdateConnectionAliasPermissionResult',
        480: 'AccessDeniedException',
        481: 'InvalidParameterValuesException',
        482: 'ResourceLimitExceededException',
        483: 'ResourceNotFoundException',
        484: 'ResourceAssociatedException',
        485: 'InvalidResourceStateException',
        486: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Shares or unshares a connection alias with one account by specifying whether that account has permission to associate the connection alias with a directory. If the association permission is granted, the connection alias is shared with that account. If the association permission is revoked, the connection alias is unshared with the account. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </li> <li> <p>To delete a connection alias that has been shared, the shared account must first disassociate the connection alias from any directories it has been associated with. Then you must unshare the connection alias from the account it has been shared with. You can delete a connection alias only after it is no longer shared with any accounts or associated with any directories.</p> </li> </ul> </note>',
        operationId: 'UpdateConnectionAliasPermission',
      },
    },
  )
