import { Elysia } from 'elysia'
import {
  BooleanSchema,
  InternalServerExceptionSchema,
  ListStatementsLimitSchema,
  ListStatementsRequestSchema,
  ListStatementsResponseSchema,
  ParameterNameSchema,
  ParameterValueSchema,
  SecretArnSchema,
  SqlParameterSchema,
  SqlParametersListSchema,
  StatementDataSchema,
  StatementIdSchema,
  StatementListSchema,
  StatementNameStringSchema,
  StatementStringSchema,
  StatementStringListSchema,
  StatusStringSchema,
  StringSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRedshiftdataListstatementsModel } from './model'

export const xAmzTargetRedshiftdataListstatements = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListStatementsLimit: ListStatementsLimitSchema,
    ListStatementsRequest: ListStatementsRequestSchema,
    ListStatementsResponse: ListStatementsResponseSchema,
    ParameterName: ParameterNameSchema,
    ParameterValue: ParameterValueSchema,
    SecretArn: SecretArnSchema,
    SqlParameter: SqlParameterSchema,
    SqlParametersList: SqlParametersListSchema,
    StatementData: StatementDataSchema,
    StatementId: StatementIdSchema,
    StatementList: StatementListSchema,
    StatementNameString: StatementNameStringSchema,
    StatementString: StatementStringSchema,
    StatementStringList: StatementStringListSchema,
    StatusString: StatusStringSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=RedshiftData.ListStatements', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRedshiftdataListstatementsModel.ListStatementsQuery,
    headers: XAmzTargetRedshiftdataListstatementsModel.ListStatementsHeaders,
    body: 'ListStatementsRequest',
    response: {
      200: 'ListStatementsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>List of SQL statements. By default, only finished statements are shown. A token is returned to page through the statement list. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      operationId: 'ListStatements',
    },
  })
