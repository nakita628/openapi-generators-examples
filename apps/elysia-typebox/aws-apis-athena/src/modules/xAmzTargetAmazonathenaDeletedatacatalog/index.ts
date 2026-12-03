import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  DeleteDataCatalogInputSchema,
  DeleteDataCatalogOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaDeletedatacatalogModel } from './model'

export const xAmzTargetAmazonathenaDeletedatacatalog = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    DeleteDataCatalogInput: DeleteDataCatalogInputSchema,
    DeleteDataCatalogOutput: DeleteDataCatalogOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.DeleteDataCatalog', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaDeletedatacatalogModel.DeleteDataCatalogHeaders,
    body: 'DeleteDataCatalogInput',
    response: {
      200: 'DeleteDataCatalogOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: { tags: [], description: 'Deletes a data catalog.', operationId: 'DeleteDataCatalog' },
  })
