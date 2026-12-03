import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  JobNotFoundExceptionSchema,
  DescribeTargetedSentimentDetectionJobResponseSchema,
  DescribeTargetedSentimentDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobHandler =
  new Hono().post(
    '/#X-Amz-Target=Comprehend_20171127.DescribeTargetedSentimentDetectionJob',
    describeRoute({
      operationId: 'DescribeTargetedSentimentDetectionJob',
      description:
        'Gets the properties associated with a targeted sentiment detection job. Use this operation to get the status of the job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeTargetedSentimentDetectionJobResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'JobNotFoundException',
          content: { 'application/json': { schema: resolver(JobNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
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
        'x-amz-target': v.literal('Comprehend_20171127.DescribeTargetedSentimentDetectionJob'),
      }),
    ),
    validator('json', DescribeTargetedSentimentDetectionJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
