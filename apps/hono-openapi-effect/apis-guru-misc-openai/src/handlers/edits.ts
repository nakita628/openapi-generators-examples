import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateEditRequestSchema, CreateEditResponseSchema } from '../components'

export const editsHandler = new Hono().post(
  '/edits',
  describeRoute({
    operationId: 'createEdit',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateEditResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Creates a new edit for the provided input, instruction, and parameters.',
    tags: ['OpenAI'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateEditRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
