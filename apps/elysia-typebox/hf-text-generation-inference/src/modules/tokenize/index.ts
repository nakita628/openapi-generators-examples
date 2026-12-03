import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  GenerateParametersSchema,
  GenerateRequestSchema,
  GrammarTypeSchema,
  JsonSchemaConfigSchema,
  SimpleTokenSchema,
  TokenizeResponseSchema,
} from '../../components/schemas'
import { TokenizeModel } from './model'

export const tokenize = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    GenerateParameters: GenerateParametersSchema,
    GenerateRequest: GenerateRequestSchema,
    GrammarType: GrammarTypeSchema,
    JsonSchemaConfig: JsonSchemaConfigSchema,
    SimpleToken: SimpleTokenSchema,
    TokenizeResponse: TokenizeResponseSchema,
  })
  .post('/tokenize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateRequest',
    response: { 200: 'TokenizeResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Text Generation Inference'],
      summary: 'Tokenize inputs',
      operationId: 'tokenize',
    },
  })
