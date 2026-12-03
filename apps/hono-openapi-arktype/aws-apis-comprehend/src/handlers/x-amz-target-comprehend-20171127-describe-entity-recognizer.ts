import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Comprehend_20171127.DescribeEntityRecognizer'",
    }),
  ),
  validator('json', DescribeEntityRecognizerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
