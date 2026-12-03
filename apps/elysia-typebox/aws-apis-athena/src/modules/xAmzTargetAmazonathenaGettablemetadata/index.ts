import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  ColumnSchema,
  ColumnListSchema,
  CommentStringSchema,
  GetTableMetadataInputSchema,
  GetTableMetadataOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MetadataExceptionSchema,
  NameStringSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
  TableMetadataSchema,
  TableTypeStringSchema,
  TimestampSchema,
  TypeStringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGettablemetadataModel } from './model'

export const xAmzTargetAmazonathenaGettablemetadata = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    Column: ColumnSchema,
    ColumnList: ColumnListSchema,
    CommentString: CommentStringSchema,
    GetTableMetadataInput: GetTableMetadataInputSchema,
    GetTableMetadataOutput: GetTableMetadataOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MetadataException: MetadataExceptionSchema,
    NameString: NameStringSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
    TableMetadata: TableMetadataSchema,
    TableTypeString: TableTypeStringSchema,
    Timestamp: TimestampSchema,
    TypeString: TypeStringSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetTableMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGettablemetadataModel.GetTableMetadataHeaders,
    body: 'GetTableMetadataInput',
    response: {
      200: 'GetTableMetadataOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'MetadataException',
    },
    detail: {
      tags: [],
      description: 'Returns table metadata for the specified catalog, database, and table.',
      operationId: 'GetTableMetadata',
    },
  })
