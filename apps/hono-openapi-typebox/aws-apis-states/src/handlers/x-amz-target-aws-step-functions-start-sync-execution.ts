import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            schema: resolver(toStandardSchemaV1(StartSyncExecutionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnSchema)) } },
      },
      '481': {
        description: 'InvalidExecutionInput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidExecutionInputSchema)) },
        },
      },
      '482': {
        description: 'InvalidName',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidNameSchema)) },
        },
      },
      '483': {
        description: 'StateMachineDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StateMachineDoesNotExistSchema)),
          },
        },
      },
      '484': {
        description: 'StateMachineDeleting',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(StateMachineDeletingSchema)) },
        },
      },
      '485': {
        description: 'StateMachineTypeNotSupported',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StateMachineTypeNotSupportedSchema)),
          },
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
        'x-amz-target': Type.Literal('AWSStepFunctions.StartSyncExecution'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(StartSyncExecutionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
