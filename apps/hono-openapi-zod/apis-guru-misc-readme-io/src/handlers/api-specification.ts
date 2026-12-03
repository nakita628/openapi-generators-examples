import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const apiSpecificationHandler = new Hono()
  .get(
    '/api-specification',
    describeRoute({
      description: 'Get API specification metadata',
      operationId: 'getAPISpecification',
      responses: {
        '200': {
          description: 'Successfully retrieved API specification metadata.',
          headers: { Link: { $ref: '#/components/headers/link' } },
        },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
    }),
    validator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-readme-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-specification',
    describeRoute({
      description:
        'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/guides/docs/automatically-sync-api-specification-with-github',
      operationId: 'uploadAPISpecification',
      responses: {
        '201': { description: 'The API specification successfully imported' },
        '400': { description: 'There was a validation error during import' },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
    }),
    validator('header', z.object({ 'x-readme-version': z.string() })),
    validator(
      'form',
      z.object({ spec: z.file().meta({ description: 'OpenAPI/Swagger file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api-specification/:id',
    describeRoute({
      description: 'Update an API specification in ReadMe',
      operationId: 'updateAPISpecification',
      responses: {
        '200': { description: 'The API specification was updated' },
        '400': { description: 'There was a validation error during import' },
        '404': { description: 'There is no API specification with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'form',
      z.object({ spec: z.file().meta({ description: 'OpenAPI/Swagger file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-specification/:id',
    describeRoute({
      description: 'Delete an API specification in ReadMe',
      operationId: 'deleteAPISpecification',
      responses: {
        '204': { description: 'The API specification was deleted' },
        '404': { description: 'There is no API specification with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['API Specification'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
