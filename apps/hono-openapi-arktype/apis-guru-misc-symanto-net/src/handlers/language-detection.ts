import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  LanguageDetectionRequestSchema,
  LanguageDetectionResponseSchema,
  ValidationErrorsSchema,
} from '../components'

export const languageDetectionHandler = new Hono().post(
  '/language-detection',
  describeRoute({
    description:
      'Identifies what language a text is written in. Only languages that our API supports can be analyzed.\n\nReturned labels:\n* language_code of the detected language',
    operationId: 'language-detection',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LanguageDetectionResponseSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(ValidationErrorsSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Language Detection',
    tags: ['Text Analysis'],
  }),
  validator('json', LanguageDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
