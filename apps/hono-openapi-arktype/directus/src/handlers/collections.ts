import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'data?': type(CollectionsSchema).array() })),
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
            'application/json': { schema: resolver(type({ 'data?': CollectionsSchema })) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('json', type('unknown | unknown')),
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
            'application/json': { schema: resolver(type({ 'data?': CollectionsSchema })) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
            'application/json': { schema: resolver(type({ 'data?': CollectionsSchema })) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'meta?': type({
          'icon?': type('string | null').describe(
            "Name of a Google Material Design Icon that's assigned to this collection.",
          ),
          'color?': type('string | null').describe(
            'Choose the color for the icon assigned to this collection.',
          ),
          'note?': type('string | null').describe('A note describing the collection.'),
          'display_template?': type('string | null').describe(
            'Text representation of how items from this collection are shown across the system.',
          ),
          'hidden?': type('boolean').describe(
            'Whether or not the collection is hidden from the navigation in the admin app.',
          ),
          'singleton?': type('boolean').describe(
            'Whether or not the collection is treated as a single object.',
          ),
          'translation?': type('string | null').describe(
            "Key value pairs of how to show this collection's name in different languages in the admin app.",
          ),
          'versioning?': type('boolean').describe(
            'Whether or not Content Versioning is enabled for this collection.',
          ),
          'archive_field?': type('string | null').describe('What field holds the archive value.'),
          'archive_app_filter?': type('string | null').describe(
            'What value to use for "archived" items.',
          ),
          'archive_value?': type('string | null').describe(
            'What value to use to "unarchive" items.',
          ),
          'unarchive_value?': type('string | null').describe(
            'Whether or not to show the "archived" filter.',
          ),
          'sort_field?': type('string | null').describe('The sort field in the collection.'),
        }).describe('Metadata of the collection.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
