import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema } from '../components'

export const topicHandler = new Hono().get(
  '/topic/:topic_name',
  describeRoute({
    operationId: 'topic_topic__topic_name__get',
    responses: {
      '200': {
        content: { 'application/json': { schema: {} } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Topic',
  }),
  validator('param', type({ topic_name: 'string' })),
  validator('query', type({ 'message?': 'string', 'base64_message?': 'string' })),
  validator('header', type({ 'authorization?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
