import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ url: v.pipe(v.string(), v.url()) })),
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
      v.partial(
        v.object({
          filename: v.pipe(v.string(), v.description('The file to upload and validate')),
          source: v.pipe(
            v.string(),
            v.description('The text of an OpenAPI 3.0.x definition to validate'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
