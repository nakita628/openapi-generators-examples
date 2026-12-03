import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    validator('header', v.object({ 'x-readme-version': v.string() })),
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
    validator('header', v.object({ 'x-readme-version': v.string() })),
    validator(
      'form',
      v.partial(v.object({ spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file')) })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'form',
      v.partial(v.object({ spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file')) })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
