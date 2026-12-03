import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CancelStatementRequestSchema,
  CancelStatementResponseSchema,
  DatabaseConnectionExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StatementIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRedshiftdataCancelstatementModel } from './model'

export const xAmzTargetRedshiftdataCancelstatement = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CancelStatementRequest: CancelStatementRequestSchema,
    CancelStatementResponse: CancelStatementResponseSchema,
    DatabaseConnectionException: DatabaseConnectionExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatementId: StatementIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=RedshiftData.CancelStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRedshiftdataCancelstatementModel.CancelStatementHeaders,
    body: 'CancelStatementRequest',
    response: {
      200: 'CancelStatementResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'DatabaseConnectionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels a running query. To be canceled, a query must be running. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      operationId: 'CancelStatement',
    },
  })
