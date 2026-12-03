import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PostRequestSchema, TopicSentimentResponseSchema } from '../components'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  describeRoute({
    operationId: 'topic-sentiment',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TopicSentimentResponseSchema) } },
        description: '',
      },
    },
    summary: 'Extracts topics and sentiments and relates them.',
    tags: ['Text Analysis'],
  }),
  validator(
    'query',
    z.object({ domain: z.enum(['Ecom', 'Employee', 'Hotel', 'Restaurant']).exactOptional() }),
  ),
  validator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
