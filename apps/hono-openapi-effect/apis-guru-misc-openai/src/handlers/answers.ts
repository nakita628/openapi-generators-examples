import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateAnswerRequestSchema, CreateAnswerResponseSchema } from '../components'

export const answersHandler = new Hono().post(
  '/answers',
  describeRoute({
    deprecated: true,
    operationId: 'createAnswer',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAnswerResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary:
      'Answers the specified question using the provided documents and examples.\n\nThe endpoint first [searches](/docs/api-reference/searches) over provided documents or files to find relevant context. The relevant context is combined with the provided examples and question to create the prompt for [completion](/docs/api-reference/completions).\n',
    tags: ['OpenAI'],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateAnswerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
