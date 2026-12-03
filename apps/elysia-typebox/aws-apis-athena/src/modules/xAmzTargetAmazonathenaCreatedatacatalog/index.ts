import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  CreateDataCatalogInputSchema,
  CreateDataCatalogOutputSchema,
  DataCatalogTypeSchema,
  DescriptionStringSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaCreatedatacatalogModel } from './model'

export const xAmzTargetAmazonathenaCreatedatacatalog = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    CreateDataCatalogInput: CreateDataCatalogInputSchema,
    CreateDataCatalogOutput: CreateDataCatalogOutputSchema,
    DataCatalogType: DataCatalogTypeSchema,
    DescriptionString: DescriptionStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.CreateDataCatalog', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaCreatedatacatalogModel.CreateDataCatalogHeaders,
    body: 'CreateDataCatalogInput',
    response: {
      200: 'CreateDataCatalogOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Creates (registers) a data catalog with the specified name and properties. Catalogs created are visible to all users of the same Amazon Web Services account.',
      operationId: 'CreateDataCatalog',
    },
  })
