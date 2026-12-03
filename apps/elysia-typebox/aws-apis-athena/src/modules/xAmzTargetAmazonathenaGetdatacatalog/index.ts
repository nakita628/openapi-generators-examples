import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  DataCatalogSchema,
  DataCatalogTypeSchema,
  DescriptionStringSchema,
  GetDataCatalogInputSchema,
  GetDataCatalogOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetdatacatalogModel } from './model'

export const xAmzTargetAmazonathenaGetdatacatalog = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    DataCatalog: DataCatalogSchema,
    DataCatalogType: DataCatalogTypeSchema,
    DescriptionString: DescriptionStringSchema,
    GetDataCatalogInput: GetDataCatalogInputSchema,
    GetDataCatalogOutput: GetDataCatalogOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetDataCatalog', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetdatacatalogModel.GetDataCatalogHeaders,
    body: 'GetDataCatalogInput',
    response: {
      200: 'GetDataCatalogOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Returns the specified data catalog.',
      operationId: 'GetDataCatalog',
    },
  })
