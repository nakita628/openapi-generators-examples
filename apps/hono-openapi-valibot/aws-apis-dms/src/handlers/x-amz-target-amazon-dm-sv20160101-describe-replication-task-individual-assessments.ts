import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  DescribeReplicationTaskIndividualAssessmentsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationTaskIndividualAssessmentsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
    describeRoute({
      operationId: 'DescribeReplicationTaskIndividualAssessments',
      description:
        '<p>Returns a paginated list of individual assessments based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, and assessment status values.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeReplicationTaskIndividualAssessmentsResponseSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundFault',
          content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() }))),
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
        'x-amz-target': v.literal(
          'AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
        ),
      }),
    ),
    validator('json', DescribeReplicationTaskIndividualAssessmentsMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
