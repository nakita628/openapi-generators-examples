import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidNameSchema,
  TooManyTagsSchema,
  CreateStateMachineOutputSchema,
  CreateStateMachineInputSchema,
  InvalidArnSchema,
  InvalidDefinitionSchema,
  InvalidLoggingConfigurationSchema,
  InvalidTracingConfigurationSchema,
  StateMachineAlreadyExistsSchema,
  StateMachineDeletingSchema,
  StateMachineLimitExceededSchema,
  StateMachineTypeNotSupportedSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsCreateStateMachineHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.CreateStateMachine',
  describeRoute({
    operationId: 'CreateStateMachine',
    description:
      '<p>Creates a state machine. A state machine consists of a collection of states that can do work (<code>Task</code> states), determine to which states to transition next (<code>Choice</code> states), stop an execution with an error (<code>Fail</code> states), and so on. State machines are specified using a JSON-based, structured language. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-amazon-states-language.html">Amazon States Language</a> in the Step Functions User Guide.</p> <p>If you set the <code>publish</code> parameter of this API action to <code>true</code>, it publishes version <code>1</code> as the first revision of the state machine.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <note> <p> <code>CreateStateMachine</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if it was already created. <code>CreateStateMachine</code>\'s idempotency check is based on the state machine <code>name</code>, <code>definition</code>, <code>type</code>, <code>LoggingConfiguration</code>, and <code>TracingConfiguration</code>. The check is also based on the <code>publish</code> and <code>versionDescription</code> parameters. If a following request has a different <code>roleArn</code> or <code>tags</code>, Step Functions will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>roleArn</code> and <code>tags</code> will not be updated, even if they are different.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateStateMachineOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
      '481': {
        description: 'InvalidDefinition',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDefinitionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidName',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidNameSchema)) },
        },
      },
      '483': {
        description: 'InvalidLoggingConfiguration',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLoggingConfigurationSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidTracingConfiguration',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTracingConfigurationSchema)),
          },
        },
      },
      '485': {
        description: 'StateMachineAlreadyExists',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineAlreadyExistsSchema)),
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
        description: 'StateMachineLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineLimitExceededSchema)),
          },
        },
      },
      '488': {
        description: 'StateMachineTypeNotSupported',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineTypeNotSupportedSchema)),
          },
        },
      },
      '489': {
        description: 'TooManyTags',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsSchema)) },
        },
      },
      '490': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.CreateStateMachine'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateStateMachineInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
