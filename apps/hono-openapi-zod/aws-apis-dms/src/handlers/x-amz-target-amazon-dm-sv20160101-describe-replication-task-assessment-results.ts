import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'),
      }),
    ),
    validator('json', DescribeReplicationTaskAssessmentResultsMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
