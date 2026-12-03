import { Elysia } from 'elysia'
import {
  BestOfSequenceSchema,
  DetailsSchema,
  ErrorResponseSchema,
  FinishReasonSchema,
  GenerateParametersSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  GrammarTypeSchema,
  JsonSchemaConfigSchema,
  PrefillTokenSchema,
  TokenSchema,
} from '../../components/schemas'
import { GenerateModel } from './model'

export const generate = new Elysia()
  .model({
    BestOfSequence: BestOfSequenceSchema,
    Details: DetailsSchema,
    ErrorResponse: ErrorResponseSchema,
    FinishReason: FinishReasonSchema,
    GenerateParameters: GenerateParametersSchema,
    GenerateRequest: GenerateRequestSchema,
    GenerateResponse: GenerateResponseSchema,
    GrammarType: GrammarTypeSchema,
    JsonSchemaConfig: JsonSchemaConfigSchema,
    PrefillToken: PrefillTokenSchema,
    Token: TokenSchema,
  })
  .post('/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateRequest',
    response: {
      200: 'GenerateResponse',
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens',
      operationId: 'generate',
    },
  })
