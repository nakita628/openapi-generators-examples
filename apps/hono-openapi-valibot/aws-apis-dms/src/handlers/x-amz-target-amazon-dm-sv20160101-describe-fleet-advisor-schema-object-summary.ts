import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'x-amz-target': v.literal('AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'),
      }),
    ),
    validator('json', DescribeFleetAdvisorSchemaObjectSummaryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
