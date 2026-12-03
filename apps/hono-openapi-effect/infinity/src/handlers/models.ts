import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { OpenAIModelInfoSchema } from '../components'

export const modelsHandler = new Hono().get(
  '/models',
  describeRoute({
    summary: ' Models',
    description: 'get models endpoint',
    operationId: 'models',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpenAIModelInfoSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
