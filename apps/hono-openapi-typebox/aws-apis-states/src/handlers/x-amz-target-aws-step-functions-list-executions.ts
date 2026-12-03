import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidArnSchema,
  StateMachineTypeNotSupportedSchema,
  ValidationExceptionSchema,
  ResourceNotFoundSchema,
  StateMachineDoesNotExistSchema,
  InvalidTokenSchema,
  ListExecutionsOutputSchema,
  ListExecutionsInputSchema,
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

export const xAmzTargetAwsStepFunctionsListExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
  describeRoute({
    operationId: 'ListExecutions',
    description:
      '<p>Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN.</p> <p>You can also provide a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> ARN or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a> ARN to list the executions associated with a specific alias or version.</p> <p>Results are sorted by time, with the most recent execution first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ListExecutionsOutputSchema)) },
        },
      },
      '480': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnSchema)) } },
      },
      '481': {
        description: 'InvalidToken',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTokenSchema)) },
        },
      },
      '482': {
        description: 'StateMachineDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StateMachineDoesNotExistSchema)),
          },
        },
      },
      '483': {
        description: 'StateMachineTypeNotSupported',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StateMachineTypeNotSupportedSchema)),
          },
        },
      },
      '484': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '485': {
        description: 'ResourceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        'x-amz-target': Type.Literal('AWSStepFunctions.ListExecutions'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListExecutionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
