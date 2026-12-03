import { Elysia } from 'elysia'
import {
  ClassifierModelSchema,
  EmbeddingModelSchema,
  InfoSchema,
  ModelTypeSchema,
} from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({
    ClassifierModel: ClassifierModelSchema,
    EmbeddingModel: EmbeddingModelSchema,
    Info: InfoSchema,
    ModelType: ModelTypeSchema,
  })
  .get('/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Info' },
    detail: {
      tags: ['Text Embeddings Inference'],
      summary: 'Text Embeddings Inference endpoint info',
      operationId: 'get_model_info',
    },
  })
