import { Elysia } from 'elysia'
import {
  ArnSchema,
  CloudWatchLogsLogGroupSchema,
  DefinitionSchema,
  DescribeStateMachineInputSchema,
  DescribeStateMachineOutputSchema,
  EnabledSchema,
  IncludeExecutionDataSchema,
  InvalidArnSchema,
  LogDestinationSchema,
  LogDestinationListSchema,
  LogLevelSchema,
  LoggingConfigurationSchema,
  MapRunLabelSchema,
  NameSchema,
  RevisionIdSchema,
  StateMachineDoesNotExistSchema,
  StateMachineStatusSchema,
  StateMachineTypeSchema,
  TimestampSchema,
  TracingConfigurationSchema,
  VersionDescriptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsDescribestatemachineModel } from './model'

export const xAmzTargetAwsstepfunctionsDescribestatemachine = new Elysia()
  .model({
    Arn: ArnSchema,
    CloudWatchLogsLogGroup: CloudWatchLogsLogGroupSchema,
    Definition: DefinitionSchema,
    DescribeStateMachineInput: DescribeStateMachineInputSchema,
    DescribeStateMachineOutput: DescribeStateMachineOutputSchema,
    Enabled: EnabledSchema,
    IncludeExecutionData: IncludeExecutionDataSchema,
    InvalidArn: InvalidArnSchema,
    LogDestination: LogDestinationSchema,
    LogDestinationList: LogDestinationListSchema,
    LogLevel: LogLevelSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    MapRunLabel: MapRunLabelSchema,
    Name: NameSchema,
    RevisionId: RevisionIdSchema,
    StateMachineDoesNotExist: StateMachineDoesNotExistSchema,
    StateMachineStatus: StateMachineStatusSchema,
    StateMachineType: StateMachineTypeSchema,
    Timestamp: TimestampSchema,
    TracingConfiguration: TracingConfigurationSchema,
    VersionDescription: VersionDescriptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.DescribeStateMachine', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsDescribestatemachineModel.DescribeStateMachineHeaders,
    body: 'DescribeStateMachineInput',
    response: {
      200: 'DescribeStateMachineOutput',
      480: 'InvalidArn',
      481: 'StateMachineDoesNotExist',
    },
    detail: {
      tags: [],
      description:
        "<p>Provides information about a state machine's definition, its IAM role Amazon Resource Name (ARN), and configuration.</p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following qualified state machine ARN refers to an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a version ARN or an alias ARN, the request starts execution for that version or alias.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> </li> </ul> <p>This API action returns the details for a state machine version if the <code>stateMachineArn</code> you specify is a state machine version ARN.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>",
      operationId: 'DescribeStateMachine',
    },
  })
