import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  AutomationExecutionNotFoundExceptionSchema,
  GetAutomationExecutionResultSchema,
  GetAutomationExecutionRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetAutomationExecution',
  describeRoute({
    operationId: 'GetAutomationExecution',
    description: 'Get detailed information about a particular Automation execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetAutomationExecutionResultSchema)),
          },
        },
      },
      '480': {
        description: 'AutomationExecutionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AutomationExecutionNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetAutomationExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetAutomationExecutionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
