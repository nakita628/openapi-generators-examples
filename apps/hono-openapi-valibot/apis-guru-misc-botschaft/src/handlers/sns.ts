import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, SnsMessageRequestSchema } from '../components'

export const snsHandler = new Hono()
  .get(
    '/sns',
    describeRoute({
      operationId: 'sns_get_sns_get',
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
      summary: 'Sns Get',
      tags: ['sns'],
    }),
    validator('query', v.partial(v.object({ message: v.string(), base64_message: v.string() }))),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sns',
    describeRoute({
      operationId: 'sns_post_sns_post',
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
      summary: 'Sns Post',
      tags: ['sns'],
    }),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
    validator('json', SnsMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
