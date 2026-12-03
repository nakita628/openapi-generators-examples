import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CollectionsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(CollectionsSchema)) }),
                ),
              ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CollectionsSchema) })),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('json', toStandardSchemaV1(Type.Union([Type.Any(), Type.Any()]))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CollectionsSchema) })),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CollectionsSchema) })),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Collections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          meta: Type.Optional(
            Type.Object(
              {
                icon: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "Name of a Google Material Design Icon that's assigned to this collection.",
                      examples: ['people'],
                    }),
                    Type.Null(),
                  ]),
                ),
                color: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'Choose the color for the icon assigned to this collection.',
                      examples: ['#6644ff'],
                    }),
                    Type.Null(),
                  ]),
                ),
                note: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'A note describing the collection.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                display_template: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Text representation of how items from this collection are shown across the system.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                hidden: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not the collection is hidden from the navigation in the admin app.',
                    examples: [false],
                  }),
                ),
                singleton: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the collection is treated as a single object.',
                    examples: [false],
                  }),
                ),
                translation: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "Key value pairs of how to show this collection's name in different languages in the admin app.",
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                versioning: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not Content Versioning is enabled for this collection.',
                    examples: [false],
                  }),
                ),
                archive_field: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'What field holds the archive value.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                archive_app_filter: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'What value to use for "archived" items.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                archive_value: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'What value to use to "unarchive" items.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                unarchive_value: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'Whether or not to show the "archived" filter.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                sort_field: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The sort field in the collection.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Metadata of the collection.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
