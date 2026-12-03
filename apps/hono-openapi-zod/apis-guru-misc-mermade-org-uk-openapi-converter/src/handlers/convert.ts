import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator('query', z.object({ url: z.url() })),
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
      z.object({
        filename: z
          .string()
          .meta({ description: 'The file to upload and convert' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'The text of a Swagger 2.0 definition to convert' })
          .exactOptional(),
        validate: z.literal('on').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
