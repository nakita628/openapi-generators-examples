import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuthenticationProviderCreateSchema,
  UpdateAuthenticationProviderRequestSchema,
  AuthenticationProviderResponseResponse,
  GetAllAuthenticationProviderResponseResponse,
} from '../components'

export const authenticationProvidersHandler = new Hono()
  .get(
    '/authentication_providers',
    describeRoute({
      description: 'Returns a list of your SSO authentication providers.',
      operationId: 'findAuthenticationProviders',
      responses: {
        '200': GetAllAuthenticationProviderResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all SSO authentication providers',
      tags: ['Authentication Providers'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?':
          "'name' | '-name' | 'short_name' | '-short_name' | 'active' | '-active' | 'created_at' | '-created_at' | 'updated_at' | '-updated_at'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication_providers',
    describeRoute({
      description: 'Creates an authentication provider.',
      operationId: 'CreateAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '422': { description: 'Bad request' },
      },
      summary: 'Creates an authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('json', AuthenticationProviderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication_providers/:id',
    describeRoute({
      description: 'Retrieves the details of an existing authentication provider.',
      operationId: 'getAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authentication_providers/:id',
    describeRoute({
      description: 'Deletes an existing authentication provider.',
      operationId: 'DeleteAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes an authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication_providers/:id',
    describeRoute({
      description: 'Updates settings of an existing authentication provider.',
      operationId: 'updateAuthenticationProvider',
      responses: {
        '200': AuthenticationProviderResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a authentication provider',
      tags: ['Authentication Providers'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateAuthenticationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
