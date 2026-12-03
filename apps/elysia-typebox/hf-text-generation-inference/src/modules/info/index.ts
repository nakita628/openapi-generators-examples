import { Elysia } from 'elysia'
import { InfoSchema } from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({ Info: InfoSchema })
  .get('/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Info' },
    detail: {
      tags: ['Text Generation Inference'],
      summary: 'Text Generation Inference endpoint info',
      operationId: 'get_model_info',
    },
  })
