import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExtensionsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    describeRoute({
      summary: 'List Extensions',
      description: 'List the installed extensions and their configuration in the project.',
      operationId: 'listExtensions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(ExtensionsSchema).array() })),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
      },
      tags: ['Extensions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:name',
    describeRoute({
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': ExtensionsSchema })) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'json',
      type({
        'meta?': type({
          'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
        }).describe(
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    describeRoute({
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensionBundle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': ExtensionsSchema })) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', type({ bundle: 'string', name: 'string' })),
    validator(
      'json',
      type({
        'meta?': type({
          'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
        }).describe(
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
