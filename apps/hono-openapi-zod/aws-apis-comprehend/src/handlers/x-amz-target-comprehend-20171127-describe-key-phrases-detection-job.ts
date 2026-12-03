import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  JobNotFoundExceptionSchema,
  DescribeKeyPhrasesDetectionJobResponseSchema,
  DescribeKeyPhrasesDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeKeyPhrasesDetectionJob',
  describeRoute({
    operationId: 'DescribeKeyPhrasesDetectionJob',
    description:
      'Gets the properties associated with a key phrases detection job. Use this operation to get the status of a detection job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeKeyPhrasesDetectionJobResponseSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Comprehend_20171127.DescribeKeyPhrasesDetectionJob'),
    }),
  ),
  validator('json', DescribeKeyPhrasesDetectionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
