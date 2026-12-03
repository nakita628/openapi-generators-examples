import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConnectionAliasIdSchema,
  DisassociateConnectionAliasRequestSchema,
  DisassociateConnectionAliasResultSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDisassociateconnectionaliasModel } from './model'

export const xAmzTargetWorkspacesserviceDisassociateconnectionalias = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConnectionAliasId: ConnectionAliasIdSchema,
    DisassociateConnectionAliasRequest: DisassociateConnectionAliasRequestSchema,
    DisassociateConnectionAliasResult: DisassociateConnectionAliasResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceDisassociateconnectionaliasModel.DisassociateConnectionAliasHeaders,
    body: 'DisassociateConnectionAliasRequest',
    response: {
      200: 'DisassociateConnectionAliasResult',
      480: 'AccessDeniedException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterValuesException',
      483: 'InvalidResourceStateException',
      484: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
      operationId: 'DisassociateConnectionAlias',
    },
  })
