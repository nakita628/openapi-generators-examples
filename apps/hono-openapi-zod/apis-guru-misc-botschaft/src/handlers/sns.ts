import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ message: z.string().exactOptional(), base64_message: z.string().exactOptional() }),
    ),
    validator('header', z.object({ authorization: z.string().exactOptional() })),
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
    validator('header', z.object({ authorization: z.string().exactOptional() })),
    validator('json', SnsMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
