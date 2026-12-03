import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  QueryExecutionIdSchema,
  StopQueryExecutionInputSchema,
  StopQueryExecutionOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaStopqueryexecutionModel } from './model'

export const xAmzTargetAmazonathenaStopqueryexecution = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    QueryExecutionId: QueryExecutionIdSchema,
    StopQueryExecutionInput: StopQueryExecutionInputSchema,
    StopQueryExecutionOutput: StopQueryExecutionOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.StopQueryExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaStopqueryexecutionModel.StopQueryExecutionHeaders,
    body: 'StopQueryExecutionInput',
    response: {
      200: 'StopQueryExecutionOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops a query execution. Requires you to have access to the workgroup in which the query ran.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      operationId: 'StopQueryExecution',
    },
  })
