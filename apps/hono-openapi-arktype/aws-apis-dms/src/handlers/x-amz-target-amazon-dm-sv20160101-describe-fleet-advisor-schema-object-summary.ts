import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidResourceStateFaultSchema,
  DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  DescribeFleetAdvisorSchemaObjectSummaryRequestSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    describeRoute({
      operationId: 'DescribeFleetAdvisorSchemaObjectSummary',
      description:
        'Provides descriptions of the schemas discovered by your Fleet Advisor collectors.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeFleetAdvisorSchemaObjectSummaryResponseSchema),
            },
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
        'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'",
      }),
    ),
    validator('json', DescribeFleetAdvisorSchemaObjectSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
