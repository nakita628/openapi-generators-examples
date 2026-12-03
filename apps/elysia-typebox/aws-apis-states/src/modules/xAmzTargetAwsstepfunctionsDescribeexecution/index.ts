import { Elysia } from 'elysia'
import {
  ArnSchema,
  CloudWatchEventsExecutionDataDetailsSchema,
  DescribeExecutionInputSchema,
  DescribeExecutionOutputSchema,
  ExecutionDoesNotExistSchema,
  ExecutionStatusSchema,
  InvalidArnSchema,
  LongArnSchema,
  NameSchema,
  SensitiveCauseSchema,
  SensitiveDataSchema,
  SensitiveErrorSchema,
  TimestampSchema,
  TraceHeaderSchema,
  IncludedDetailsSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDescribeexecutionModel } from './model'

export const xAmzTargetAwsstepfunctionsDescribeexecution = new Elysia()
  .model({
    Arn: ArnSchema,
    CloudWatchEventsExecutionDataDetails: CloudWatchEventsExecutionDataDetailsSchema,
    DescribeExecutionInput: DescribeExecutionInputSchema,
    DescribeExecutionOutput: DescribeExecutionOutputSchema,
    ExecutionDoesNotExist: ExecutionDoesNotExistSchema,
    ExecutionStatus: ExecutionStatusSchema,
    InvalidArn: InvalidArnSchema,
    LongArn: LongArnSchema,
    Name: NameSchema,
    SensitiveCause: SensitiveCauseSchema,
    SensitiveData: SensitiveDataSchema,
    SensitiveError: SensitiveErrorSchema,
    Timestamp: TimestampSchema,
    TraceHeader: TraceHeaderSchema,
    IncludedDetails: IncludedDetailsSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.DescribeExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsDescribeexecutionModel.DescribeExecutionHeaders,
    body: 'DescribeExecutionInput',
    response: { 200: 'DescribeExecutionOutput', 480: 'ExecutionDoesNotExist', 481: 'InvalidArn' },
    detail: {
      tags: [],
      description:
        "<p>Provides information about a state machine execution, such as the state machine associated with the execution, the execution input and output, and relevant execution metadata. Use this API action to return the Map Run Amazon Resource Name (ARN) if the execution was dispatched by a Map Run.</p> <p>If you specify a version or alias ARN when you call the <a>StartExecution</a> API action, <code>DescribeExecution</code> returns that ARN.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>Executions of an <code>EXPRESS</code> state machinearen't supported by <code>DescribeExecution</code> unless a Map Run dispatched them.</p>",
      operationId: 'DescribeExecution',
    },
  })
