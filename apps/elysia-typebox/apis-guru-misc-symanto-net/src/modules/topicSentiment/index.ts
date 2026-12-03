import { Elysia } from 'elysia'
import {
  PostSchema,
  PostRequestSchema,
  SentimentSchema,
  TopicSchema,
  TopicSentimentSchema,
  TopicSentimentOutputSchema,
  TopicSentimentResponseSchema,
} from '../../components/schemas'
import { TopicSentimentModel } from './model'

export const topicSentiment = new Elysia()
  .model({
    Post: PostSchema,
    PostRequest: PostRequestSchema,
    Sentiment: SentimentSchema,
    Topic: TopicSchema,
    TopicSentiment: TopicSentimentSchema,
    TopicSentimentOutput: TopicSentimentOutputSchema,
    TopicSentimentResponse: TopicSentimentResponseSchema,
  })
  .post('/topic-sentiment', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TopicSentimentModel.topicSentimentQuery,
    body: 'PostRequest',
    response: { 200: 'TopicSentimentResponse' },
    detail: {
      tags: ['Text Analysis'],
      summary: 'Extracts topics and sentiments and relates them.',
      operationId: 'topic-sentiment',
    },
  })
