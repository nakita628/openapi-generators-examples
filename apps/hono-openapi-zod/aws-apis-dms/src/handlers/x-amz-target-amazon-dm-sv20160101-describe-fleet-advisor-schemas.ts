import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxRecords: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeFleetAdvisorSchemas'),
    }),
  ),
  validator('json', DescribeFleetAdvisorSchemasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
