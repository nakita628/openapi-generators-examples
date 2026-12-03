import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  ConflictExceptionSchema,
  CreateVocabularyFilterResponseSchema,
  CreateVocabularyFilterRequestSchema,
} from '../components'

export const xAmzTargetTranscribeCreateVocabularyFilterHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateVocabularyFilter',
  describeRoute({
    operationId: 'CreateVocabularyFilter',
    description:
      '<p>Creates a new custom vocabulary filter.</p> <p>You can use custom vocabulary filters to mask, delete, or flag specific words from your transcript. Custom vocabulary filters are commonly used to mask profanity in transcripts.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/vocabulary-filtering.html">Vocabulary filtering</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateVocabularyFilterResponseSchema) } },
      },
      '480': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      'x-amz-target': "'Transcribe.CreateVocabularyFilter'",
    }),
  ),
  validator('json', CreateVocabularyFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
