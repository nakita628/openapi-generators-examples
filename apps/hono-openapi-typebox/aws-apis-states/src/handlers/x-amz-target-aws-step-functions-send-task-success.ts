import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidTokenSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
  SendTaskSuccessOutputSchema,
  SendTaskSuccessInputSchema,
  InvalidOutputSchema,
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

export const xAmzTargetAwsStepFunctionsSendTaskSuccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
  describeRoute({
    operationId: 'SendTaskSuccess',
    description:
      'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> completed successfully.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SendTaskSuccessOutputSchema)) },
        },
      },
      '480': {
        description: 'TaskDoesNotExist',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TaskDoesNotExistSchema)) },
        },
      },
      '481': {
        description: 'InvalidOutput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidOutputSchema)) },
        },
      },
      '482': {
        description: 'InvalidToken',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTokenSchema)) },
        },
      },
      '483': {
        description: 'TaskTimedOut',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TaskTimedOutSchema)) },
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
        'x-amz-target': Type.Literal('AWSStepFunctions.SendTaskSuccess'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(SendTaskSuccessInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
