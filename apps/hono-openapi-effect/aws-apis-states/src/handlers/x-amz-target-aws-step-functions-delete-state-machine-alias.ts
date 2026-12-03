import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArnSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ResourceNotFoundSchema,
  DeleteStateMachineAliasOutputSchema,
  DeleteStateMachineAliasInputSchema,
} from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(DeleteStateMachineAliasOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
      '482': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.DeleteStateMachineAlias'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteStateMachineAliasInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
