import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  InvalidFilterValueSchema,
  DescribeAutomationStepExecutionsResultSchema,
  DescribeAutomationStepExecutionsRequestSchema,
  AutomationExecutionNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeAutomationStepExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
  describeRoute({
    operationId: 'DescribeAutomationStepExecutions',
    description:
      'Information about all active and terminated step executions in an Automation workflow.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeAutomationStepExecutionsResultSchema),
            ),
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
        description: 'InvalidNextToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidFilterKey',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFilterKeySchema)),
          },
        },
      },
      '483': {
        description: 'InvalidFilterValue',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFilterValueSchema)),
          },
        },
      },
      '484': {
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
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeAutomationStepExecutions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAutomationStepExecutionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
