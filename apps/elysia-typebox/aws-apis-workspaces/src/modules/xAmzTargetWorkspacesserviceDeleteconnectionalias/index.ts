import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConnectionAliasIdSchema,
  DeleteConnectionAliasRequestSchema,
  DeleteConnectionAliasResultSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceAssociatedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDeleteconnectionaliasModel } from './model'

export const xAmzTargetWorkspacesserviceDeleteconnectionalias = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConnectionAliasId: ConnectionAliasIdSchema,
    DeleteConnectionAliasRequest: DeleteConnectionAliasRequestSchema,
    DeleteConnectionAliasResult: DeleteConnectionAliasResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceAssociatedException: ResourceAssociatedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DeleteConnectionAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDeleteconnectionaliasModel.DeleteConnectionAliasHeaders,
    body: 'DeleteConnectionAliasRequest',
    response: {
      200: 'DeleteConnectionAliasResult',
      480: 'ResourceNotFoundException',
      481: 'ResourceAssociatedException',
      482: 'AccessDeniedException',
      483: 'InvalidParameterValuesException',
      484: 'InvalidResourceStateException',
      485: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified connection alias. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <important> <p> <b>If you will no longer be using a fully qualified domain name (FQDN) as the registration code for your WorkSpaces users, you must take certain precautions to prevent potential security issues.</b> For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html#cross-region-redirection-security-considerations"> Security Considerations if You Stop Using Cross-Region Redirection</a>.</p> </important> <note> <p>To delete a connection alias that has been shared, the shared account must first disassociate the connection alias from any directories it has been associated with. Then you must unshare the connection alias from the account it has been shared with. You can delete a connection alias only after it is no longer shared with any accounts or associated with any directories.</p> </note>',
      operationId: 'DeleteConnectionAlias',
    },
  })
