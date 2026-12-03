import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'MaxRecords?': 'string', 'Marker?': 'string' })),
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
        'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'",
      }),
    ),
    validator('json', DescribeReplicationTaskIndividualAssessmentsMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
