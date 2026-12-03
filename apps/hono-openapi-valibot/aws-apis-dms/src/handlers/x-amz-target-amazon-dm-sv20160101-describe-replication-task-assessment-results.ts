import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  DescribeReplicationTaskAssessmentResultsResponseSchema,
  DescribeReplicationTaskAssessmentResultsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationTaskAssessmentResultsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    describeRoute({
      operationId: 'DescribeReplicationTaskAssessmentResults',
      description:
        '<p>Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results.</p> <p>For more information about DMS task assessments, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeReplicationTaskAssessmentResultsResponseSchema),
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
        'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'),
      }),
    ),
    validator('json', DescribeReplicationTaskAssessmentResultsMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
