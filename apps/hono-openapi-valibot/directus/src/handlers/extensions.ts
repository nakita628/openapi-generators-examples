import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: v.array(ExtensionsSchema) }))),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ExtensionsSchema }))),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          meta: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the extension is enabled.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ExtensionsSchema }))),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', v.object({ bundle: v.string(), name: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          meta: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the extension is enabled.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
