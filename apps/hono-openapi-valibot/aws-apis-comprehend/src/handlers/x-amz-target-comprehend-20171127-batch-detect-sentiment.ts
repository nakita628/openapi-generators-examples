import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  BatchSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  BatchDetectSentimentResponseSchema,
  BatchDetectSentimentRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127BatchDetectSentimentHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectSentiment',
  describeRoute({
    operationId: 'BatchDetectSentiment',
    description:
      'Inspects a batch of documents and returns an inference of the prevailing sentiment, <code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>, in each one.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchDetectSentimentResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TextSizeLimitExceededException',
        content: { 'application/json': { schema: resolver(TextSizeLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedLanguageException',
        content: { 'application/json': { schema: resolver(UnsupportedLanguageExceptionSchema) } },
      },
      '483': {
        description: 'BatchSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(BatchSizeLimitExceededExceptionSchema) },
        },
      },
      '484': {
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
      'x-amz-target': v.literal('Comprehend_20171127.BatchDetectSentiment'),
    }),
  ),
  validator('json', BatchDetectSentimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
