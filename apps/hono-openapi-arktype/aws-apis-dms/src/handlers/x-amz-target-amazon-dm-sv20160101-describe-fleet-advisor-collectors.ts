import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorCollectors'",
    }),
  ),
  validator('json', DescribeFleetAdvisorCollectorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
