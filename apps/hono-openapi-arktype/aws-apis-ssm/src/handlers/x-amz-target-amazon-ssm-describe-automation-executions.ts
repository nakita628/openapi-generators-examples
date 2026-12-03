import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeAutomationExecutions'",
    }),
  ),
  validator('json', DescribeAutomationExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
