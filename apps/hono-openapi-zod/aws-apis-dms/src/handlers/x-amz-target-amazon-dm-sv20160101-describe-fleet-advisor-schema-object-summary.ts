import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'x-amz-target': z.literal('AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'),
      }),
    ),
    validator('json', DescribeFleetAdvisorSchemaObjectSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
