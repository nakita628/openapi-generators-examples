import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssociationStatusSchema,
  AwsAccountSchema,
  ConnectionAliasSchema,
  ConnectionAliasAssociationSchema,
  ConnectionAliasAssociationListSchema,
  ConnectionAliasIdSchema,
  ConnectionAliasIdListSchema,
  ConnectionAliasListSchema,
  ConnectionAliasStateSchema,
  ConnectionIdentifierSchema,
  ConnectionStringSchema,
  DescribeConnectionAliasesRequestSchema,
  DescribeConnectionAliasesResultSchema,
  InvalidParameterValuesExceptionSchema,
  LimitSchema,
  NonEmptyStringSchema,
  OperationNotSupportedExceptionSchema,
  PaginationTokenSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeconnectionaliasesModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeconnectionaliases = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociationStatus: AssociationStatusSchema,
    AwsAccount: AwsAccountSchema,
    ConnectionAlias: ConnectionAliasSchema,
    ConnectionAliasAssociation: ConnectionAliasAssociationSchema,
    ConnectionAliasAssociationList: ConnectionAliasAssociationListSchema,
    ConnectionAliasId: ConnectionAliasIdSchema,
    ConnectionAliasIdList: ConnectionAliasIdListSchema,
    ConnectionAliasList: ConnectionAliasListSchema,
    ConnectionAliasState: ConnectionAliasStateSchema,
    ConnectionIdentifier: ConnectionIdentifierSchema,
    ConnectionString: ConnectionStringSchema,
    DescribeConnectionAliasesRequest: DescribeConnectionAliasesRequestSchema,
    DescribeConnectionAliasesResult: DescribeConnectionAliasesResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    Limit: LimitSchema,
    NonEmptyString: NonEmptyStringSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    PaginationToken: PaginationTokenSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeConnectionAliases', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceDescribeconnectionaliasesModel.DescribeConnectionAliasesHeaders,
    body: 'DescribeConnectionAliasesRequest',
    response: {
      200: 'DescribeConnectionAliasesResult',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValuesException',
      482: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list that describes the connection aliases used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
      operationId: 'DescribeConnectionAliases',
    },
  })
