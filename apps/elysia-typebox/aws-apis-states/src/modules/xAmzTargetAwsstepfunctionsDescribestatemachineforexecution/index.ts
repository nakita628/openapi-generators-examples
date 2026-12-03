import { Elysia } from 'elysia'
import {
  ArnSchema,
  CloudWatchLogsLogGroupSchema,
  DefinitionSchema,
  DescribeStateMachineForExecutionInputSchema,
  DescribeStateMachineForExecutionOutputSchema,
  EnabledSchema,
  ExecutionDoesNotExistSchema,
  IncludeExecutionDataSchema,
  InvalidArnSchema,
  LogDestinationSchema,
  LogDestinationListSchema,
  LogLevelSchema,
  LoggingConfigurationSchema,
  LongArnSchema,
  MapRunLabelSchema,
  NameSchema,
  RevisionIdSchema,
  TimestampSchema,
  TracingConfigurationSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDescribestatemachineforexecutionModel } from './model'

export const xAmzTargetAwsstepfunctionsDescribestatemachineforexecution = new Elysia()
  .model({
    Arn: ArnSchema,
    CloudWatchLogsLogGroup: CloudWatchLogsLogGroupSchema,
    Definition: DefinitionSchema,
    DescribeStateMachineForExecutionInput: DescribeStateMachineForExecutionInputSchema,
    DescribeStateMachineForExecutionOutput: DescribeStateMachineForExecutionOutputSchema,
    Enabled: EnabledSchema,
    ExecutionDoesNotExist: ExecutionDoesNotExistSchema,
    IncludeExecutionData: IncludeExecutionDataSchema,
    InvalidArn: InvalidArnSchema,
    LogDestination: LogDestinationSchema,
    LogDestinationList: LogDestinationListSchema,
    LogLevel: LogLevelSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    LongArn: LongArnSchema,
    MapRunLabel: MapRunLabelSchema,
    Name: NameSchema,
    RevisionId: RevisionIdSchema,
    Timestamp: TimestampSchema,
    TracingConfiguration: TracingConfigurationSchema,
  })
  .post(
    '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsstepfunctionsDescribestatemachineforexecutionModel.DescribeStateMachineForExecutionHeaders,
      body: 'DescribeStateMachineForExecutionInput',
      response: {
        200: 'DescribeStateMachineForExecutionOutput',
        480: 'ExecutionDoesNotExist',
        481: 'InvalidArn',
      },
      detail: {
        tags: [],
        description:
          "<p>Provides information about a state machine's definition, its execution role ARN, and configuration. If a Map Run dispatched the execution, this action returns the Map Run Amazon Resource Name (ARN) in the response. The state machine returned is the state machine associated with the Map Run.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>",
        operationId: 'DescribeStateMachineForExecution',
      },
    },
  )
