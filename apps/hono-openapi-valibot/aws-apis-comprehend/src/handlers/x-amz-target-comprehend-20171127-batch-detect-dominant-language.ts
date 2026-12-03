import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BatchDetectDominantLanguageResponseSchema,
  BatchDetectDominantLanguageRequestSchema,
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  BatchSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
} from '../components'

export const xAmzTargetComprehend20171127BatchDetectDominantLanguageHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectDominantLanguage',
  describeRoute({
    operationId: 'BatchDetectDominantLanguage',
    description:
      'Determines the dominant language of the input text for a batch of documents. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchDetectDominantLanguageResponseSchema) },
        },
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
        description: 'BatchSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(BatchSizeLimitExceededExceptionSchema) },
        },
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
      'x-amz-target': v.literal('Comprehend_20171127.BatchDetectDominantLanguage'),
    }),
  ),
  validator('json', BatchDetectDominantLanguageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
