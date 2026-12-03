import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ data: z.array(ExtensionsSchema).exactOptional() })),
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
              schema: resolver(z.object({ data: ExtensionsSchema.exactOptional() })),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'json',
      z.object({
        meta: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          })
          .exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ data: ExtensionsSchema.exactOptional() })),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', z.object({ bundle: z.string(), name: z.string() })),
    validator(
      'json',
      z.object({
        meta: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
