import { Elysia } from 'elysia'
import {
  ArnSchema,
  ExecutionListSchema,
  ExecutionListItemSchema,
  ExecutionStatusSchema,
  InvalidArnSchema,
  InvalidTokenSchema,
  ListExecutionsInputSchema,
  ListExecutionsOutputSchema,
  ListExecutionsPageTokenSchema,
  LongArnSchema,
  NameSchema,
  PageSizeSchema,
  ResourceNotFoundSchema,
  StateMachineDoesNotExistSchema,
  StateMachineTypeNotSupportedSchema,
  TimestampSchema,
  UnsignedIntegerSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsListexecutionsModel } from './model'

export const xAmzTargetAwsstepfunctionsListexecutions = new Elysia()
  .model({
    Arn: ArnSchema,
    ExecutionList: ExecutionListSchema,
    ExecutionListItem: ExecutionListItemSchema,
    ExecutionStatus: ExecutionStatusSchema,
    InvalidArn: InvalidArnSchema,
    InvalidToken: InvalidTokenSchema,
    ListExecutionsInput: ListExecutionsInputSchema,
    ListExecutionsOutput: ListExecutionsOutputSchema,
    ListExecutionsPageToken: ListExecutionsPageTokenSchema,
    LongArn: LongArnSchema,
    Name: NameSchema,
    PageSize: PageSizeSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StateMachineDoesNotExist: StateMachineDoesNotExistSchema,
    StateMachineTypeNotSupported: StateMachineTypeNotSupportedSchema,
    Timestamp: TimestampSchema,
    UnsignedInteger: UnsignedIntegerSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.ListExecutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsstepfunctionsListexecutionsModel.ListExecutionsQuery,
    headers: XAmzTargetAwsstepfunctionsListexecutionsModel.ListExecutionsHeaders,
    body: 'ListExecutionsInput',
    response: {
      200: 'ListExecutionsOutput',
      480: 'InvalidArn',
      481: 'InvalidToken',
      482: 'StateMachineDoesNotExist',
      483: 'StateMachineTypeNotSupported',
      484: 'ValidationException',
      485: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN.</p> <p>You can also provide a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> ARN or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a> ARN to list the executions associated with a specific alias or version.</p> <p>Results are sorted by time, with the most recent execution first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
      operationId: 'ListExecutions',
    },
  })
