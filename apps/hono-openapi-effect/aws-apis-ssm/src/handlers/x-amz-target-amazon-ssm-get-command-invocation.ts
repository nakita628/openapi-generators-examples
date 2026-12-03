import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
  GetCommandInvocationResultSchema,
  GetCommandInvocationRequestSchema,
  InvalidPluginNameSchema,
  InvocationDoesNotExistSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetCommandInvocationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetCommandInvocation',
  describeRoute({
    operationId: 'GetCommandInvocation',
    description:
      '<p>Returns detailed information about command execution for an invocation or plugin.</p> <p> <code>GetCommandInvocation</code> only gives the execution status of a plugin in a document. To get the command execution status on a specific managed node, use <a>ListCommandInvocations</a>. To get the command execution status across managed nodes, use <a>ListCommands</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCommandInvocationResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidCommandId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommandIdSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidPluginName',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPluginNameSchema)),
          },
        },
      },
      '484': {
        description: 'InvocationDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvocationDoesNotExistSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetCommandInvocation'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCommandInvocationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
