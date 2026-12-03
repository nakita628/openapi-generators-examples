import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(v.object({ domain: v.picklist(['Ecom', 'Employee', 'Hotel', 'Restaurant']) })),
  ),
  validator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
