import { Elysia } from 'elysia'
import {
  DeleteServerCatalogRequestSchema,
  DeleteServerCatalogResponseSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024DeleteservercatalogModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Deleteservercatalog = new Elysia()
  .model({
    DeleteServerCatalogRequest: DeleteServerCatalogRequestSchema,
    DeleteServerCatalogResponse: DeleteServerCatalogResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024DeleteservercatalogModel.DeleteServerCatalogHeaders,
      body: 'DeleteServerCatalogRequest',
      response: {
        200: 'DeleteServerCatalogResponse',
        480: 'UnauthorizedOperationException',
        481: 'OperationNotPermittedException',
        482: 'InvalidParameterException',
        483: 'MissingRequiredParameterException',
      },
      detail: {
        tags: [],
        description: 'Deletes all servers from your server catalog.',
        operationId: 'DeleteServerCatalog',
      },
    },
  )
