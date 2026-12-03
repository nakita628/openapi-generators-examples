import { Elysia } from 'elysia'
import {
  ImportServerCatalogRequestSchema,
  ImportServerCatalogResponseSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  NoConnectorsAvailableExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024ImportservercatalogModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Importservercatalog = new Elysia()
  .model({
    ImportServerCatalogRequest: ImportServerCatalogRequestSchema,
    ImportServerCatalogResponse: ImportServerCatalogResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    NoConnectorsAvailableException: NoConnectorsAvailableExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024ImportservercatalogModel.ImportServerCatalogHeaders,
      body: 'ImportServerCatalogRequest',
      response: {
        200: 'ImportServerCatalogResponse',
        480: 'UnauthorizedOperationException',
        481: 'OperationNotPermittedException',
        482: 'InvalidParameterException',
        483: 'MissingRequiredParameterException',
        484: 'NoConnectorsAvailableException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gathers a complete list of on-premises servers. Connectors must be installed and monitoring all servers to import.</p> <p>This call returns immediately, but might take additional time to retrieve all the servers.</p>',
        operationId: 'ImportServerCatalog',
      },
    },
  )
