import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  DetectDominantLanguageResponseSchema,
  DetectDominantLanguageRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DetectDominantLanguageHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectDominantLanguage',
  describeRoute({
    operationId: 'DetectDominantLanguage',
    description:
      'Determines the dominant language of the input text. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DetectDominantLanguageResponseSchema) } },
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
      'x-amz-target': "'Comprehend_20171127.DetectDominantLanguage'",
    }),
  ),
  validator('json', DetectDominantLanguageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
