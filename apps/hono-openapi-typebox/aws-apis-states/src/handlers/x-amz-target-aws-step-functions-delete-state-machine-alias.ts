import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidArnSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ResourceNotFoundSchema,
  DeleteStateMachineAliasOutputSchema,
  DeleteStateMachineAliasInputSchema,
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

export const xAmzTargetAwsStepFunctionsDeleteStateMachineAliasHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DeleteStateMachineAlias',
  describeRoute({
    operationId: 'DeleteStateMachineAlias',
    description:
      '<p>Deletes a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a>.</p> <p>After you delete a state machine alias, you can\'t use it to start executions. When you delete a state machine alias, Step Functions doesn\'t delete the state machine versions that alias references.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateStateMachineAlias</a> </p> </li> <li> <p> <a>DescribeStateMachineAlias</a> </p> </li> <li> <p> <a>ListStateMachineAliases</a> </p> </li> <li> <p> <a>UpdateStateMachineAlias</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteStateMachineAliasOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnSchema)) } },
      },
      '482': {
        description: 'ResourceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundSchema)) },
        },
      },
      '483': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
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
        'x-amz-target': Type.Literal('AWSStepFunctions.DeleteStateMachineAlias'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteStateMachineAliasInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
