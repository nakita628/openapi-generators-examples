import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  DescribeAutomationExecutionsResultSchema,
  DescribeAutomationExecutionsRequestSchema,
  InvalidFilterKeySchema,
  InvalidFilterValueSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeAutomationExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
  describeRoute({
    operationId: 'DescribeAutomationExecutions',
    description: 'Provides details about all active and terminated Automation executions.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeAutomationExecutionsResultSchema) },
        },
      },
      '480': {
        description: 'InvalidFilterKey',
        content: { 'application/json': { schema: resolver(InvalidFilterKeySchema) } },
      },
      '481': {
        description: 'InvalidFilterValue',
        content: { 'application/json': { schema: resolver(InvalidFilterValueSchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.DescribeAutomationExecutions'),
    }),
  ),
  validator('json', DescribeAutomationExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
