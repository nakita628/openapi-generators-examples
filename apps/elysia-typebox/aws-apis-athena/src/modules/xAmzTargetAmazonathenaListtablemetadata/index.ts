import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  ColumnSchema,
  ColumnListSchema,
  CommentStringSchema,
  ExpressionStringSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTableMetadataInputSchema,
  ListTableMetadataOutputSchema,
  MaxTableMetadataCountSchema,
  MetadataExceptionSchema,
  NameStringSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
  TableMetadataSchema,
  TableMetadataListSchema,
  TableTypeStringSchema,
  TimestampSchema,
  TokenSchema,
  TypeStringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListtablemetadataModel } from './model'

export const xAmzTargetAmazonathenaListtablemetadata = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    Column: ColumnSchema,
    ColumnList: ColumnListSchema,
    CommentString: CommentStringSchema,
    ExpressionString: ExpressionStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTableMetadataInput: ListTableMetadataInputSchema,
    ListTableMetadataOutput: ListTableMetadataOutputSchema,
    MaxTableMetadataCount: MaxTableMetadataCountSchema,
    MetadataException: MetadataExceptionSchema,
    NameString: NameStringSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
    TableMetadata: TableMetadataSchema,
    TableMetadataList: TableMetadataListSchema,
    TableTypeString: TableTypeStringSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    TypeString: TypeStringSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListTableMetadata', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListtablemetadataModel.ListTableMetadataQuery,
    headers: XAmzTargetAmazonathenaListtablemetadataModel.ListTableMetadataHeaders,
    body: 'ListTableMetadataInput',
    response: {
      200: 'ListTableMetadataOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'MetadataException',
    },
    detail: {
      tags: [],
      description: 'Lists the metadata for the tables in the specified data catalog database.',
      operationId: 'ListTableMetadata',
    },
  })
