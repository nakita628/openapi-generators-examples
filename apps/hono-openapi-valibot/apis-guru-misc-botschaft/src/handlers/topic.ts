import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ topic_name: v.string() })),
  validator('query', v.partial(v.object({ message: v.string(), base64_message: v.string() }))),
  validator('header', v.partial(v.object({ authorization: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
