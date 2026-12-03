import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidNameSchema,
  InvalidArnSchema,
  StateMachineDeletingSchema,
  ValidationExceptionSchema,
  StateMachineDoesNotExistSchema,
  StartExecutionOutputSchema,
  StartExecutionInputSchema,
  ExecutionLimitExceededSchema,
  ExecutionAlreadyExistsSchema,
  InvalidExecutionInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsStartExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StartExecution',
  describeRoute({
    operationId: 'StartExecution',
    description:
      '<p>Starts a state machine execution.</p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following qualified state machine ARN refers to an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a version ARN or an alias ARN, the request starts execution for that version or alias.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> </li> </ul> <p>If you start an execution with an unqualified state machine ARN, Step Functions uses the latest revision of the state machine for the execution.</p> <p>To start executions of a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, call <code>StartExecution</code> and provide the version ARN or the ARN of an <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> that points to the version.</p> <note> <p> <code>StartExecution</code> is idempotent for <code>STANDARD</code> workflows. For a <code>STANDARD</code> workflow, if you call <code>StartExecution</code> with the same name and input as a running execution, the call succeeds and return the same response as the original request. If the execution is closed or if the input is different, it returns a <code>400 ExecutionAlreadyExists</code> error. You can reuse names after 90 days. </p> <p> <code>StartExecution</code> isn\'t idempotent for <code>EXPRESS</code> workflows. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartExecutionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ExecutionLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExecutionLimitExceededSchema)),
          },
        },
      },
      '481': {
        description: 'ExecutionAlreadyExists',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExecutionAlreadyExistsSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
      '483': {
        description: 'InvalidExecutionInput',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidExecutionInputSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidName',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidNameSchema)) },
        },
      },
      '485': {
        description: 'StateMachineDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineDoesNotExistSchema)),
          },
        },
      },
      '486': {
        description: 'StateMachineDeleting',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineDeletingSchema)),
          },
        },
      },
      '487': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSStepFunctions.StartExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
