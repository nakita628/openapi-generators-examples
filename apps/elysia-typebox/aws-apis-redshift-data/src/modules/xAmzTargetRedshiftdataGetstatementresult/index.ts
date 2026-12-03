import { Elysia } from 'elysia'
import {
  BlobSchema,
  BoxedBooleanSchema,
  BoxedDoubleSchema,
  BoxedLongSchema,
  ColumnMetadataSchema,
  ColumnMetadataListSchema,
  FieldSchema,
  FieldListSchema,
  GetStatementResultRequestSchema,
  GetStatementResultResponseSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  LongSchema,
  ResourceNotFoundExceptionSchema,
  SqlRecordsSchema,
  StatementIdSchema,
  StringSchema,
  ValidationExceptionSchema,
  BoolSchema,
} from '../../components/schemas'
import { XAmzTargetRedshiftdataGetstatementresultModel } from './model'

export const xAmzTargetRedshiftdataGetstatementresult = new Elysia()
  .model({
    Blob: BlobSchema,
    BoxedBoolean: BoxedBooleanSchema,
    BoxedDouble: BoxedDoubleSchema,
    BoxedLong: BoxedLongSchema,
    ColumnMetadata: ColumnMetadataSchema,
    ColumnMetadataList: ColumnMetadataListSchema,
    Field: FieldSchema,
    FieldList: FieldListSchema,
    GetStatementResultRequest: GetStatementResultRequestSchema,
    GetStatementResultResponse: GetStatementResultResponseSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    Long: LongSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SqlRecords: SqlRecordsSchema,
    StatementId: StatementIdSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
    Bool: BoolSchema,
  })
  .post('/#X-Amz-Target=RedshiftData.GetStatementResult', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRedshiftdataGetstatementresultModel.GetStatementResultQuery,
    headers: XAmzTargetRedshiftdataGetstatementresultModel.GetStatementResultHeaders,
    body: 'GetStatementResultRequest',
    response: {
      200: 'GetStatementResultResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Fetches the temporarily cached result of an SQL statement. A token is returned to page through the statement results. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      operationId: 'GetStatementResult',
    },
  })
