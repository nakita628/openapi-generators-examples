import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CollectionsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      summary: 'List Collections',
      description: 'Returns a list of the collections available in the project.',
      operationId: 'getCollections',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(CollectionsSchema).exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    describeRoute({
      summary: 'Create a Collection',
      description: 'Create a new collection in Directus.',
      operationId: 'createCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CollectionsSchema.exactOptional() })),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('json', z.union([z.any(), z.any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:id',
    describeRoute({
      summary: 'Retrieve a Collection',
      description: 'Retrieves the details of a single collection.',
      operationId: 'getCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CollectionsSchema.exactOptional() })),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:id',
    describeRoute({
      summary: 'Delete a Collection',
      description:
        'Delete an existing collection. Warning: This will delete the whole collection, including the items within. Proceed with caution.',
      operationId: 'deleteCollection',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:id',
    describeRoute({
      summary: 'Update a Collection',
      description: 'Update an existing collection.',
      operationId: 'updateCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CollectionsSchema.exactOptional() })),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        meta: z
          .object({
            icon: z
              .string()
              .nullable()
              .meta({
                description:
                  "Name of a Google Material Design Icon that's assigned to this collection.",
                examples: ['people'],
              })
              .exactOptional(),
            color: z
              .string()
              .nullable()
              .meta({
                description: 'Choose the color for the icon assigned to this collection.',
                examples: ['#6644ff'],
              })
              .exactOptional(),
            note: z
              .string()
              .nullable()
              .meta({ description: 'A note describing the collection.', examples: [null] })
              .exactOptional(),
            display_template: z
              .string()
              .nullable()
              .meta({
                description:
                  'Text representation of how items from this collection are shown across the system.',
                examples: [null],
              })
              .exactOptional(),
            hidden: z
              .boolean()
              .meta({
                description:
                  'Whether or not the collection is hidden from the navigation in the admin app.',
                examples: [false],
              })
              .exactOptional(),
            singleton: z
              .boolean()
              .meta({
                description: 'Whether or not the collection is treated as a single object.',
                examples: [false],
              })
              .exactOptional(),
            translation: z
              .string()
              .nullable()
              .meta({
                description:
                  "Key value pairs of how to show this collection's name in different languages in the admin app.",
                examples: [null],
              })
              .exactOptional(),
            versioning: z
              .boolean()
              .meta({
                description: 'Whether or not Content Versioning is enabled for this collection.',
                examples: [false],
              })
              .exactOptional(),
            archive_field: z
              .string()
              .nullable()
              .meta({ description: 'What field holds the archive value.', examples: [null] })
              .exactOptional(),
            archive_app_filter: z
              .string()
              .nullable()
              .meta({ description: 'What value to use for "archived" items.', examples: [null] })
              .exactOptional(),
            archive_value: z
              .string()
              .nullable()
              .meta({ description: 'What value to use to "unarchive" items.', examples: [null] })
              .exactOptional(),
            unarchive_value: z
              .string()
              .nullable()
              .meta({
                description: 'Whether or not to show the "archived" filter.',
                examples: [null],
              })
              .exactOptional(),
            sort_field: z
              .string()
              .nullable()
              .meta({ description: 'The sort field in the collection.', examples: [null] })
              .exactOptional(),
          })
          .meta({ description: 'Metadata of the collection.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
