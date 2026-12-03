import { Elysia } from 'elysia'
import {
  ImportAppCatalogRequestSchema,
  ImportAppCatalogResponseSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  RoleNameSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024ImportappcatalogModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Importappcatalog = new Elysia()
  .model({
    ImportAppCatalogRequest: ImportAppCatalogRequestSchema,
    ImportAppCatalogResponse: ImportAppCatalogResponseSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    RoleName: RoleNameSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024ImportappcatalogModel.ImportAppCatalogHeaders,
      body: 'ImportAppCatalogRequest',
      response: {
        200: 'ImportAppCatalogResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Allows application import from Migration Hub.',
        operationId: 'ImportAppCatalog',
      },
    },
  )
