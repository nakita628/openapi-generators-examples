import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  DatabaseSchema,
  DatabaseListSchema,
  DescriptionStringSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListDatabasesInputSchema,
  ListDatabasesOutputSchema,
  MaxDatabasesCountSchema,
  MetadataExceptionSchema,
  NameStringSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListdatabasesModel } from './model'

export const xAmzTargetAmazonathenaListdatabases = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    Database: DatabaseSchema,
    DatabaseList: DatabaseListSchema,
    DescriptionString: DescriptionStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDatabasesInput: ListDatabasesInputSchema,
    ListDatabasesOutput: ListDatabasesOutputSchema,
    MaxDatabasesCount: MaxDatabasesCountSchema,
    MetadataException: MetadataExceptionSchema,
    NameString: NameStringSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListDatabases', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListdatabasesModel.ListDatabasesQuery,
    headers: XAmzTargetAmazonathenaListdatabasesModel.ListDatabasesHeaders,
    body: 'ListDatabasesInput',
    response: {
      200: 'ListDatabasesOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'MetadataException',
    },
    detail: {
      tags: [],
      description: 'Lists the databases in the specified data catalog.',
      operationId: 'ListDatabases',
    },
  })
