import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociateConnectionAliasRequestSchema,
  AssociateConnectionAliasResultSchema,
  ConnectionAliasIdSchema,
  ConnectionIdentifierSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  NonEmptyStringSchema,
  OperationNotSupportedExceptionSchema,
  ResourceAssociatedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceAssociateconnectionaliasModel } from './model'

export const xAmzTargetWorkspacesserviceAssociateconnectionalias = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateConnectionAliasRequest: AssociateConnectionAliasRequestSchema,
    AssociateConnectionAliasResult: AssociateConnectionAliasResultSchema,
    ConnectionAliasId: ConnectionAliasIdSchema,
    ConnectionIdentifier: ConnectionIdentifierSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceAssociatedException: ResourceAssociatedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceAssociateconnectionaliasModel.AssociateConnectionAliasHeaders,
    body: 'AssociateConnectionAliasRequest',
    response: {
      200: 'AssociateConnectionAliasResult',
      480: 'ResourceAssociatedException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'InvalidParameterValuesException',
      484: 'InvalidResourceStateException',
      485: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
      operationId: 'AssociateConnectionAlias',
    },
  })
