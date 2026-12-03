import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidArnSchema,
  InvalidDefinitionSchema,
  InvalidLoggingConfigurationSchema,
  InvalidTracingConfigurationSchema,
  StateMachineDeletingSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StateMachineDoesNotExistSchema,
  UpdateStateMachineOutputSchema,
  UpdateStateMachineInputSchema,
  MissingRequiredParameterSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetAwsStepFunctionsUpdateStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateStateMachine',
  describeRoute({
    operationId: 'UpdateStateMachine',
    description:
      '<p>Updates an existing state machine by modifying its <code>definition</code>, <code>roleArn</code>, or <code>loggingConfiguration</code>. Running executions will continue to use the previous <code>definition</code> and <code>roleArn</code>. You must include at least one of <code>definition</code> or <code>roleArn</code> or you will receive a <code>MissingRequiredParameter</code> error.</p> <p>A qualified state machine ARN refers to a <i>Distributed Map state</i> defined within a state machine. For example, the qualified state machine ARN <code>arn:partition:states:region:account-id:stateMachine:stateMachineName/mapStateLabel</code> refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in the state machine named <code>stateMachineName</code>.</p> <p>A qualified state machine ARN can either refer to a <i>Distributed Map state</i> defined within a state machine, a version ARN, or an alias ARN.</p> <p>The following are some examples of qualified and unqualified state machine ARNs:</p> <ul> <li> <p>The following qualified state machine ARN refers to a <i>Distributed Map state</i> with a label <code>mapStateLabel</code> in a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:partition:states:region:account-id:stateMachine:myStateMachine/mapStateLabel</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a <i>Distributed Map state</i>, the request fails with <code>ValidationException</code>.</p> </note> </li> <li> <p>The following qualified state machine ARN refers to an alias named <code>PROD</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine:PROD&gt;</code> </p> <note> <p>If you provide a qualified state machine ARN that refers to a version ARN or an alias ARN, the request starts execution for that version or alias.</p> </note> </li> <li> <p>The following unqualified state machine ARN refers to a state machine named <code>myStateMachine</code>.</p> <p> <code>arn:&lt;partition&gt;:states:&lt;region&gt;:&lt;account-id&gt;:stateMachine:&lt;myStateMachine&gt;</code> </p> </li> </ul> <p>After you update your state machine, you can set the <code>publish</code> parameter to <code>true</code> in the same action to publish a new <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>. This way, you can opt-in to strict versioning of your state machine.</p> <note> <p>Step Functions assigns monotonically increasing integers for state machine versions, starting at version number 1.</p> </note> <note> <p>All <code>StartExecution</code> calls within a few seconds use the updated <code>definition</code> and <code>roleArn</code>. Executions started immediately after you call <code>UpdateStateMachine</code> may use the previous state machine <code>definition</code> and <code>roleArn</code>. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateStateMachineOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnSchema)) } },
      },
      '481': {
        description: 'InvalidDefinition',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidDefinitionSchema)) },
        },
      },
      '482': {
        description: 'InvalidLoggingConfiguration',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidLoggingConfigurationSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidTracingConfiguration',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTracingConfigurationSchema)),
          },
        },
      },
      '484': {
        description: 'MissingRequiredParameter',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MissingRequiredParameterSchema)),
          },
        },
      },
      '485': {
        description: 'StateMachineDeleting',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(StateMachineDeletingSchema)) },
        },
      },
      '486': {
        description: 'StateMachineDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StateMachineDoesNotExistSchema)),
          },
        },
      },
      '487': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
        },
      },
      '489': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSStepFunctions.UpdateStateMachine'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateStateMachineInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
