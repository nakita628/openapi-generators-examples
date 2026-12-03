import { Elysia } from 'elysia'
import { ModelInfoSchema, OpenAIModelInfoSchema } from '../../components/schemas'
import { ModelsModel } from './model'

export const models = new Elysia()
  .model({ ModelInfo: ModelInfoSchema, OpenAIModelInfo: OpenAIModelInfoSchema })
  .get('/models', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OpenAIModelInfo' },
    detail: {
      tags: [],
      summary: ' Models',
      description: 'get models endpoint',
      operationId: 'models',
    },
  })
