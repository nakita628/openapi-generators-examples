import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  DataCatalogTypeSchema,
  DescriptionStringSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
  UpdateDataCatalogInputSchema,
  UpdateDataCatalogOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUpdatedatacatalogModel } from './model'

export const xAmzTargetAmazonathenaUpdatedatacatalog = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    DataCatalogType: DataCatalogTypeSchema,
    DescriptionString: DescriptionStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
    UpdateDataCatalogInput: UpdateDataCatalogInputSchema,
    UpdateDataCatalogOutput: UpdateDataCatalogOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UpdateDataCatalog', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUpdatedatacatalogModel.UpdateDataCatalogHeaders,
    body: 'UpdateDataCatalogInput',
    response: {
      200: 'UpdateDataCatalogOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Updates the data catalog that has the specified name.',
      operationId: 'UpdateDataCatalog',
    },
  })
