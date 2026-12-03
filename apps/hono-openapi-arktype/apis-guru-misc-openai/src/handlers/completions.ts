import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { CreateCompletionRequestSchema, CreateCompletionResponseSchema } from '../components'

export const completionsHandler = new Hono().post(
  '/completions',
  describeRoute({
    operationId: 'createCompletion',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CreateCompletionResponseSchema) } },
        description: 'OK',
      },
    },
    summary: 'Creates a completion for the provided prompt and parameters',
    tags: ['OpenAI'],
  }),
  validator('json', CreateCompletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
