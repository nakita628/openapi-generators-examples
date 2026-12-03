import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeStatementRequestSchema,
  DescribeStatementResponseSchema,
  InternalServerExceptionSchema,
  LongSchema,
  ParameterNameSchema,
  ParameterValueSchema,
  ResourceNotFoundExceptionSchema,
  SecretArnSchema,
  SqlParameterSchema,
  SqlParametersListSchema,
  StatementIdSchema,
  StatementStatusStringSchema,
  StatementStringSchema,
  StatusStringSchema,
  StringSchema,
  SubStatementDataSchema,
  SubStatementListSchema,
  TimestampSchema,
  ValidationExceptionSchema,
  WorkgroupNameStringSchema,
} from '../../components/schemas'
import { XAmzTargetRedshiftdataDescribestatementModel } from './model'

export const xAmzTargetRedshiftdataDescribestatement = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeStatementRequest: DescribeStatementRequestSchema,
    DescribeStatementResponse: DescribeStatementResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    Long: LongSchema,
    ParameterName: ParameterNameSchema,
    ParameterValue: ParameterValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecretArn: SecretArnSchema,
    SqlParameter: SqlParameterSchema,
    SqlParametersList: SqlParametersListSchema,
    StatementId: StatementIdSchema,
    StatementStatusString: StatementStatusStringSchema,
    StatementString: StatementStringSchema,
    StatusString: StatusStringSchema,
    String: StringSchema,
    SubStatementData: SubStatementDataSchema,
    SubStatementList: SubStatementListSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
    WorkgroupNameString: WorkgroupNameStringSchema,
  })
  .post('/#X-Amz-Target=RedshiftData.DescribeStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRedshiftdataDescribestatementModel.DescribeStatementHeaders,
    body: 'DescribeStatementRequest',
    response: {
      200: 'DescribeStatementResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the details about a specific instance when a query was run by the Amazon Redshift Data API. The information includes when the query started, when it finished, the query status, the number of rows returned, and the SQL statement. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      operationId: 'DescribeStatement',
    },
  })
