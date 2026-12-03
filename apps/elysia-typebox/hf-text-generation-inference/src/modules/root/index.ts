import { Elysia } from 'elysia'
import {
  BestOfSequenceSchema,
  CompatGenerateRequestSchema,
  DetailsSchema,
  ErrorResponseSchema,
  FinishReasonSchema,
  GenerateParametersSchema,
  GenerateResponseSchema,
  GrammarTypeSchema,
  JsonSchemaConfigSchema,
  PrefillTokenSchema,
  TokenSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    BestOfSequence: BestOfSequenceSchema,
    CompatGenerateRequest: CompatGenerateRequestSchema,
    Details: DetailsSchema,
    ErrorResponse: ErrorResponseSchema,
    FinishReason: FinishReasonSchema,
    GenerateParameters: GenerateParametersSchema,
    GenerateResponse: GenerateResponseSchema,
    GrammarType: GrammarTypeSchema,
    JsonSchemaConfig: JsonSchemaConfigSchema,
    PrefillToken: PrefillTokenSchema,
    Token: TokenSchema,
  })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompatGenerateRequest',
    response: {
      200: RootModel.compat_generateResponse200,
      422: 'ErrorResponse',
      424: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens if `stream == false` or a stream of token if `stream == true`',
      operationId: 'compat_generate',
    },
  })
