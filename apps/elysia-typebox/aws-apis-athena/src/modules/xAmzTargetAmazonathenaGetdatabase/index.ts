import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  DatabaseSchema,
  DescriptionStringSchema,
  GetDatabaseInputSchema,
  GetDatabaseOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MetadataExceptionSchema,
  NameStringSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetdatabaseModel } from './model'

export const xAmzTargetAmazonathenaGetdatabase = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    Database: DatabaseSchema,
    DescriptionString: DescriptionStringSchema,
    GetDatabaseInput: GetDatabaseInputSchema,
    GetDatabaseOutput: GetDatabaseOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MetadataException: MetadataExceptionSchema,
    NameString: NameStringSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetDatabase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetdatabaseModel.GetDatabaseHeaders,
    body: 'GetDatabaseInput',
    response: {
      200: 'GetDatabaseOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'MetadataException',
    },
    detail: {
      tags: [],
      description: 'Returns a database object for the specified database and data catalog.',
      operationId: 'GetDatabase',
    },
  })
