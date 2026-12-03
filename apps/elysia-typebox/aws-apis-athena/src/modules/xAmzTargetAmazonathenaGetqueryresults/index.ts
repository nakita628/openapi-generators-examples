import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ColumnInfoSchema,
  ColumnInfoListSchema,
  ColumnNullableSchema,
  DatumSchema,
  GetQueryResultsInputSchema,
  GetQueryResultsOutputSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LongSchema,
  MaxQueryResultsSchema,
  QueryExecutionIdSchema,
  ResultSetSchema,
  ResultSetMetadataSchema,
  RowSchema,
  RowListSchema,
  StringSchema,
  TokenSchema,
  TooManyRequestsExceptionSchema,
  DatumListSchema,
  DatumStringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetqueryresultsModel } from './model'

export const xAmzTargetAmazonathenaGetqueryresults = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ColumnInfo: ColumnInfoSchema,
    ColumnInfoList: ColumnInfoListSchema,
    ColumnNullable: ColumnNullableSchema,
    Datum: DatumSchema,
    GetQueryResultsInput: GetQueryResultsInputSchema,
    GetQueryResultsOutput: GetQueryResultsOutputSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Long: LongSchema,
    MaxQueryResults: MaxQueryResultsSchema,
    QueryExecutionId: QueryExecutionIdSchema,
    ResultSet: ResultSetSchema,
    ResultSetMetadata: ResultSetMetadataSchema,
    Row: RowSchema,
    RowList: RowListSchema,
    String: StringSchema,
    Token: TokenSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    DatumList: DatumListSchema,
    DatumString: DatumStringSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetQueryResults', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaGetqueryresultsModel.GetQueryResultsQuery,
    headers: XAmzTargetAmazonathenaGetqueryresultsModel.GetQueryResultsHeaders,
    body: 'GetQueryResultsInput',
    response: {
      200: 'GetQueryResultsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Streams the results of a single query execution specified by <code>QueryExecutionId</code> from the Athena query results location in Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a> in the <i>Amazon Athena User Guide</i>. This request does not execute the query but returns results. Use <a>StartQueryExecution</a> to run a query.</p> <p>To stream query results successfully, the IAM principal with permission to call <code>GetQueryResults</code> also must have permissions to the Amazon S3 <code>GetObject</code> action for the Athena query results location.</p> <important> <p>IAM principals with permission to the Amazon S3 <code>GetObject</code> action for the query results location are able to retrieve query results from Amazon S3 even if permission to the <code>GetQueryResults</code> action is denied. To restrict user or role access, ensure that Amazon S3 permissions to the Athena query location are denied.</p> </important>',
      operationId: 'GetQueryResults',
    },
  })
