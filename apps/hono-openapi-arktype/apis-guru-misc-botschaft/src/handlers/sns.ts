import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'message?': 'string', 'base64_message?': 'string' })),
    validator('header', type({ 'authorization?': 'string' })),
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
    validator('header', type({ 'authorization?': 'string' })),
    validator('json', SnsMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
