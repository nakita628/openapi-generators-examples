import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceStateFaultSchema,
  DescribeFleetAdvisorCollectorsResponseSchema,
  DescribeFleetAdvisorCollectorsRequestSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorCollectorsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
  describeRoute({
    operationId: 'DescribeFleetAdvisorCollectors',
    description: 'Returns a list of the Fleet Advisor collectors in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeFleetAdvisorCollectorsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeFleetAdvisorCollectors'),
    }),
  ),
  validator('json', DescribeFleetAdvisorCollectorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
