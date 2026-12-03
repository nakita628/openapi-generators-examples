import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConnectionAliasIdSchema,
  ConnectionStringSchema,
  CreateConnectionAliasRequestSchema,
  CreateConnectionAliasResultSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceCreateconnectionaliasModel } from './model'

export const xAmzTargetWorkspacesserviceCreateconnectionalias = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConnectionAliasId: ConnectionAliasIdSchema,
    ConnectionString: ConnectionStringSchema,
    CreateConnectionAliasRequest: CreateConnectionAliasRequestSchema,
    CreateConnectionAliasResult: CreateConnectionAliasResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.CreateConnectionAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceCreateconnectionaliasModel.CreateConnectionAliasHeaders,
    body: 'CreateConnectionAliasRequest',
    response: {
      200: 'CreateConnectionAliasResult',
      480: 'ResourceAlreadyExistsException',
      481: 'AccessDeniedException',
      482: 'InvalidParameterValuesException',
      483: 'ResourceLimitExceededException',
      484: 'InvalidResourceStateException',
      485: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        'Creates the specified connection alias for use with cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
      operationId: 'CreateConnectionAlias',
    },
  })
