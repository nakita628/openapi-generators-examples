import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  BatchSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  BatchDetectKeyPhrasesResponseSchema,
  BatchDetectKeyPhrasesRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127BatchDetectKeyPhrasesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectKeyPhrases',
  describeRoute({
    operationId: 'BatchDetectKeyPhrases',
    description: 'Detects the key noun phrases found in a batch of documents.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchDetectKeyPhrasesResponseSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Comprehend_20171127.BatchDetectKeyPhrases'),
    }),
  ),
  validator('json', BatchDetectKeyPhrasesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
