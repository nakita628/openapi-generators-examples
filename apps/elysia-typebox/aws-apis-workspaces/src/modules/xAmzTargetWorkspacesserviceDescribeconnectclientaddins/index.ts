import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddInNameSchema,
  AddInUrlSchema,
  AmazonUuidSchema,
  ConnectClientAddInSchema,
  ConnectClientAddInListSchema,
  DescribeConnectClientAddInsRequestSchema,
  DescribeConnectClientAddInsResultSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  LimitSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeconnectclientaddinsModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeconnectclientaddins = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddInName: AddInNameSchema,
    AddInUrl: AddInUrlSchema,
    AmazonUuid: AmazonUuidSchema,
    ConnectClientAddIn: ConnectClientAddInSchema,
    ConnectClientAddInList: ConnectClientAddInListSchema,
    DescribeConnectClientAddInsRequest: DescribeConnectClientAddInsRequestSchema,
    DescribeConnectClientAddInsResult: DescribeConnectClientAddInsResultSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    Limit: LimitSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceDescribeconnectclientaddinsModel.DescribeConnectClientAddInsHeaders,
    body: 'DescribeConnectClientAddInsRequest',
    response: {
      200: 'DescribeConnectClientAddInsResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of Amazon Connect client add-ins that have been created.',
      operationId: 'DescribeConnectClientAddIns',
    },
  })
