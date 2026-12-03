import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  JobNotFoundExceptionSchema,
  DescribeDominantLanguageDetectionJobResponseSchema,
  DescribeDominantLanguageDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobHandler =
  new Hono().post(
    '/#X-Amz-Target=Comprehend_20171127.DescribeDominantLanguageDetectionJob',
    describeRoute({
      operationId: 'DescribeDominantLanguageDetectionJob',
      description:
        'Gets the properties associated with a dominant language detection job. Use this operation to get the status of a detection job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeDominantLanguageDetectionJobResponseSchema),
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
        'x-amz-target': v.literal('Comprehend_20171127.DescribeDominantLanguageDetectionJob'),
      }),
    ),
    validator('json', DescribeDominantLanguageDetectionJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
