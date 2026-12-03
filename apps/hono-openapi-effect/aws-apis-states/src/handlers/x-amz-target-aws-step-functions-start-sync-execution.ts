import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidNameSchema,
  InvalidArnSchema,
  StateMachineDeletingSchema,
  StateMachineTypeNotSupportedSchema,
  StateMachineDoesNotExistSchema,
  InvalidExecutionInputSchema,
  StartSyncExecutionOutputSchema,
  StartSyncExecutionInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsStartSyncExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StartSyncExecution',
  describeRoute({
    operationId: 'StartSyncExecution',
    description:
      "<p>Starts a Synchronous Express state machine execution. <code>StartSyncExecution</code> is not available for <code>STANDARD</code> workflows.</p> <note> <p> <code>StartSyncExecution</code> will return a <code>200 OK</code> response, even if your execution fails, because the status code in the API response doesn't reflect function errors. Error codes are reserved for errors that prevent your execution from running, such as permissions errors, limit errors, or issues with your state machine code and configuration. </p> </note> <note> <p>This API action isn't logged in CloudTrail.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartSyncExecutionOutputSchema)),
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
        description: 'InvalidExecutionInput',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidExecutionInputSchema)),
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
        description: 'StateMachineDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineDoesNotExistSchema)),
          },
        },
      },
      '484': {
        description: 'StateMachineDeleting',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineDeletingSchema)),
          },
        },
      },
      '485': {
        description: 'StateMachineTypeNotSupported',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StateMachineTypeNotSupportedSchema)),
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.StartSyncExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartSyncExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
