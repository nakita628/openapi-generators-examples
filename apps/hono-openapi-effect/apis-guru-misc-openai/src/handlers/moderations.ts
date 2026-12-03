import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateModerationRequestSchema, CreateModerationResponseSchema } from '../components'

export const moderationsHandler = new Hono().post(
  '/moderations',
  describeRoute({
    operationId: 'createModeration',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateModerationResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: "Classifies if text violates OpenAI's Content Policy",
    tags: ['OpenAI'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateModerationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
