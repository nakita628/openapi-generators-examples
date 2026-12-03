import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator('header', type({ 'x-readme-version': 'string' })),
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
    validator('header', type({ 'x-readme-version': 'string' })),
    validator('form', type({ 'spec?': type('File').describe('OpenAPI/Swagger file') })),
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
    validator('param', type({ id: 'string' })),
    validator('form', type({ 'spec?': type('File').describe('OpenAPI/Swagger file') })),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
