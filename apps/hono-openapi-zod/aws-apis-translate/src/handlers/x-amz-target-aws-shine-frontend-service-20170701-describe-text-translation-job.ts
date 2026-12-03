import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeTextTranslationJobResponseSchema,
  DescribeTextTranslationJobRequestSchema,
} from '../components'

export const xAmzTargetAwsShineFrontendService20170701DescribeTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
    describeRoute({
      operationId: 'DescribeTextTranslationJob',
      description:
        'Gets the properties associated with an asynchronous batch translation job including name, ID, status, source and target languages, input/output S3 buckets, and so on.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeTextTranslationJobResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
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
        'x-amz-target': z.literal('AWSShineFrontendService_20170701.DescribeTextTranslationJob'),
      }),
    ),
    validator('json', DescribeTextTranslationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
