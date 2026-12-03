import { Elysia, t } from 'elysia'
import {
  GenerateParametersSchema,
  GenerateRequestSchema,
  GrammarTypeSchema,
  JsonSchemaConfigSchema,
} from '../../components/schemas'
import { GenerateStreamModel } from './model'

export const generateStream = new Elysia()
  .model({
    GenerateParameters: GenerateParametersSchema,
    GenerateRequest: GenerateRequestSchema,
    GrammarType: GrammarTypeSchema,
    JsonSchemaConfig: JsonSchemaConfigSchema,
  })
  .post('/generate_stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateRequest',
    response: { 200: t.Void(), 422: t.Void(), 424: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Text Generation Inference'],
      summary: 'Generate a stream of token using Server-Sent Events',
      operationId: 'generate_stream',
    },
  })
