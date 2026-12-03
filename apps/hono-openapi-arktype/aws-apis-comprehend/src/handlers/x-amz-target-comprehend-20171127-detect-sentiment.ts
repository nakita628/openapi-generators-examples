import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  DetectSentimentResponseSchema,
  DetectSentimentRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DetectSentimentHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectSentiment',
  describeRoute({
    operationId: 'DetectSentiment',
    description:
      'Inspects text and returns an inference of the prevailing sentiment (<code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>). ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DetectSentimentResponseSchema) } },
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
      'x-amz-target': "'Comprehend_20171127.DetectSentiment'",
    }),
  ),
  validator('json', DetectSentimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
