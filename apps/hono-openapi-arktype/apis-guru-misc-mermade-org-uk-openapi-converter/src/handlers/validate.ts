import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ValidationResultSchema } from '../components'

export const validateHandler = new Hono()
  .get(
    '/validate',
    describeRoute({
      description: '',
      operationId: 'validateUrl',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ValidationResultSchema) },
            'application/x-yaml': { schema: resolver(ValidationResultSchema) },
          },
          description: 'default',
        },
      },
      summary: 'Validate an OpenAPI 3.0.x definition',
      tags: ['validation'],
    }),
    validator('query', type({ url: 'string.url' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/validate',
    describeRoute({
      description: '',
      operationId: 'validate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ValidationResultSchema) },
            'application/x-yaml': { schema: resolver(ValidationResultSchema) },
          },
          description: 'default',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'Invalid request',
        },
      },
      summary: 'Validate an OpenAPI 3.0.x definition supplied in the body of the request',
      tags: ['validation'],
    }),
    validator(
      'form',
      type({
        'filename?': type('string').describe('The file to upload and validate'),
        'source?': type('string').describe('The text of an OpenAPI 3.0.x definition to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
