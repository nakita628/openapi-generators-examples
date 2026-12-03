import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { TopicModel } from './model'

export const topic = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/topic/:topic_name', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TopicModel.topic_topic__topic_name__getParams,
    query: TopicModel.topic_topic__topic_name__getQuery,
    headers: TopicModel.topic_topic__topic_name__getHeaders,
    response: {
      200: TopicModel.topic_topic__topic_name__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: { tags: [], summary: 'Topic', operationId: 'topic_topic__topic_name__get' },
  })
