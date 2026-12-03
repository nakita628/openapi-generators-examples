import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateCompletionRequestSchema, CreateCompletionResponseSchema } from '../components'

export const completionsHandler = new Hono().post(
  '/completions',
  describeRoute({
    operationId: 'createCompletion',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateCompletionResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Creates a completion for the provided prompt and parameters',
    tags: ['OpenAI'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateCompletionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
