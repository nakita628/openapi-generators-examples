import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorParameterSchema,
  TranslateRequestSchema,
  TranslateResponseSchema,
  TranslationSchema,
} from '../../components/schemas'
import { TranslateModel } from './model'

export const translate = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    TranslateRequest: TranslateRequestSchema,
    TranslateResponse: TranslateResponseSchema,
    Translation: TranslationSchema,
  })
  .post('/translate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TranslateRequest',
    response: {
      200: 'TranslateResponse',
      400: TranslateModel.translateResponse400,
      500: TranslateModel.translateResponse500,
    },
    detail: {
      tags: ['language'],
      description: 'Translates input text inot a given language.',
      operationId: 'translate',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    },
  })
