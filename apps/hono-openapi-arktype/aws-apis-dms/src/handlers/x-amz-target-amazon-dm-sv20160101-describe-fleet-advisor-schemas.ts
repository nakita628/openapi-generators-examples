import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidResourceStateFaultSchema,
  DescribeFleetAdvisorSchemasResponseSchema,
  DescribeFleetAdvisorSchemasRequestSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
  describeRoute({
    operationId: 'DescribeFleetAdvisorSchemas',
    description: 'Returns a list of schemas detected by Fleet Advisor Collectors in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeFleetAdvisorSchemasResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorSchemas'",
    }),
  ),
  validator('json', DescribeFleetAdvisorSchemasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
