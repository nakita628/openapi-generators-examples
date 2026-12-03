import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ topic_name: z.string() })),
  validator(
    'query',
    z.object({ message: z.string().exactOptional(), base64_message: z.string().exactOptional() }),
  ),
  validator('header', z.object({ authorization: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
