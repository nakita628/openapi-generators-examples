import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const convertHandler = new Hono()
  .get(
    '/convert',
    describeRoute({
      description: '',
      operationId: 'convertUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'default',
        },
      },
      summary: 'Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL',
      tags: ['conversion'],
    }),
    validator('query', v.object({ url: v.pipe(v.string(), v.url()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/convert',
    describeRoute({
      description: '',
      operationId: 'convert',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'default',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'Invalid request',
        },
      },
      summary: 'Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ',
      tags: ['conversion'],
    }),
    validator(
      'form',
      v.partial(
        v.object({
          filename: v.pipe(v.string(), v.description('The file to upload and convert')),
          source: v.pipe(
            v.string(),
            v.description('The text of a Swagger 2.0 definition to convert'),
          ),
          validate: v.literal('on'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
