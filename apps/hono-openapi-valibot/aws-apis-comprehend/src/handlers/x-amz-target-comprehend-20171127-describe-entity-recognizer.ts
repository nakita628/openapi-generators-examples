import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeEntityRecognizerResponseSchema,
  DescribeEntityRecognizerRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DescribeEntityRecognizerHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeEntityRecognizer',
  describeRoute({
    operationId: 'DescribeEntityRecognizer',
    description:
      'Provides details about an entity recognizer including status, S3 buckets containing training data, recognizer metadata, metrics, and so on.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEntityRecognizerResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('Comprehend_20171127.DescribeEntityRecognizer'),
    }),
  ),
  validator('json', DescribeEntityRecognizerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
