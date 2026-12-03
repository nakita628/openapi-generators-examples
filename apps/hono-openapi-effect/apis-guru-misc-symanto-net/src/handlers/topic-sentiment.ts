import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PostRequestSchema, TopicSentimentResponseSchema } from '../components'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  describeRoute({
    operationId: 'topic-sentiment',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TopicSentimentResponseSchema)),
          },
        },
        description: '',
      },
    },
    summary: 'Extracts topics and sentiments and relates them.',
    tags: ['Text Analysis'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        domain: Schema.optionalKey(Schema.Literals(['Ecom', 'Employee', 'Hotel', 'Restaurant'])),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PostRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
