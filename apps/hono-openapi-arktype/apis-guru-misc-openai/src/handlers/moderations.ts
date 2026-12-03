import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { CreateModerationRequestSchema, CreateModerationResponseSchema } from '../components'

export const moderationsHandler = new Hono().post(
  '/moderations',
  describeRoute({
    operationId: 'createModeration',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CreateModerationResponseSchema) } },
        description: 'OK',
      },
    },
    summary: "Classifies if text violates OpenAI's Content Policy",
    tags: ['OpenAI'],
  }),
  validator('json', CreateModerationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
