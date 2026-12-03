import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteModelResponseSchema, ListModelsResponseSchema, ModelSchema } from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    describeRoute({
      operationId: 'listModels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListModelsResponseSchema) } },
          description: 'OK',
        },
      },
      summary:
        'Lists the currently available models, and provides basic information about each one such as the owner and availability.',
      tags: ['OpenAI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:model',
    describeRoute({
      operationId: 'retrieveModel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelSchema) } },
          description: 'OK',
        },
      },
      summary:
        'Retrieves a model instance, providing basic information about the model such as the owner and permissioning.',
      tags: ['OpenAI'],
    }),
    validator('param', type({ model: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model',
    describeRoute({
      operationId: 'deleteModel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteModelResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Delete a fine-tuned model. You must have the Owner role in your organization.',
      tags: ['OpenAI'],
    }),
    validator('param', type({ model: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
