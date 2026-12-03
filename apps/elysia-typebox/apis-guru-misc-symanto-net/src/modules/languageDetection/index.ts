import { Elysia } from 'elysia'
import {
  LanguageDetectionSchema,
  LanguageDetectionRequestSchema,
  LanguageDetectionResponseSchema,
  LanguagePredictedSchema,
  ValidationErrorSchema,
  ValidationErrorsSchema,
} from '../../components/schemas'
import { LanguageDetectionModel } from './model'

export const languageDetection = new Elysia()
  .model({
    LanguageDetection: LanguageDetectionSchema,
    LanguageDetectionRequest: LanguageDetectionRequestSchema,
    LanguageDetectionResponse: LanguageDetectionResponseSchema,
    LanguagePredicted: LanguagePredictedSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrors: ValidationErrorsSchema,
  })
  .post('/language-detection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LanguageDetectionRequest',
    response: { 200: 'LanguageDetectionResponse', 422: 'ValidationErrors' },
    detail: {
      tags: ['Text Analysis'],
      summary: 'Language Detection',
      description:
        'Identifies what language a text is written in. Only languages that our API supports can be analyzed.\n\nReturned labels:\n* language_code of the detected language',
      operationId: 'language-detection',
    },
  })
