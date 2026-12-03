import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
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
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'name',
              '-name',
              'short_name',
              '-short_name',
              'active',
              '-active',
              'created_at',
              '-created_at',
              'updated_at',
              '-updated_at',
            ]),
            '-created_at',
          ),
          v.metadata({ examples: ['name'] }),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateAuthenticationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
