import { Elysia } from 'elysia'
import {
  ArnSchema,
  ExecutionAlreadyExistsSchema,
  ExecutionLimitExceededSchema,
  InvalidArnSchema,
  InvalidExecutionInputSchema,
  InvalidNameSchema,
  NameSchema,
  SensitiveDataSchema,
  StartExecutionInputSchema,
  StartExecutionOutputSchema,
  StateMachineDeletingSchema,
  StateMachineDoesNotExistSchema,
  TimestampSchema,
  TraceHeaderSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsStartexecutionModel } from './model'

export const xAmzTargetAwsstepfunctionsStartexecution = new Elysia()
  .model({
    Arn: ArnSchema,
    ExecutionAlreadyExists: ExecutionAlreadyExistsSchema,
    ExecutionLimitExceeded: ExecutionLimitExceededSchema,
    InvalidArn: InvalidArnSchema,
    InvalidExecutionInput: InvalidExecutionInputSchema,
    InvalidName: InvalidNameSchema,
    Name: NameSchema,
    SensitiveData: SensitiveDataSchema,
    StartExecutionInput: StartExecutionInputSchema,
    StartExecutionOutput: StartExecutionOutputSchema,
    StateMachineDeleting: StateMachineDeletingSchema,
    StateMachineDoesNotExist: StateMachineDoesNotExistSchema,
    Timestamp: TimestampSchema,
    TraceHeader: TraceHeaderSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.StartExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsStartexecutionModel.StartExecutionHeaders,
    body: 'StartExecutionInput',
    response: {
      200: 'StartExecutionOutput',
      480: 'ExecutionLimitExceeded',
      481: 'ExecutionAlreadyExists',
      482: 'InvalidArn',
      483: 'InvalidExecutionInput',
      484: 'InvalidName',
      485: 'StateMachineDoesNotExist',
      486: 'StateMachineDeleting',
      487: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts a state machine execution.</p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following qualified state machine ARN refers to an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a version ARN or an alias ARN, the request starts execution for that version or alias.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> </li> </ul> <p>If you start an execution with an unqualified state machine ARN, Step Functions uses the latest revision of the state machine for the execution.</p> <p>To start executions of a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, call <code>StartExecution</code> and provide the version ARN or the ARN of an <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> that points to the version.</p> <note> <p> <code>StartExecution</code> is idempotent for <code>STANDARD</code> workflows. For a <code>STANDARD</code> workflow, if you call <code>StartExecution</code> with the same name and input as a running execution, the call succeeds and return the same response as the original request. If the execution is closed or if the input is different, it returns a <code>400 ExecutionAlreadyExists</code> error. You can reuse names after 90 days. </p> <p> <code>StartExecution</code> isn\'t idempotent for <code>EXPRESS</code> workflows. </p> </note>',
      operationId: 'StartExecution',
    },
  })
