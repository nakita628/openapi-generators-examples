import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(CollectionsSchema)) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CollectionsSchema) }),
                ),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CollectionsSchema) }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CollectionsSchema) }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              icon: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Name of a Google Material Design Icon that's assigned to this collection.",
                  jsonSchemaExamples: ['people'],
                }),
              ),
              color: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Choose the color for the icon assigned to this collection.',
                  jsonSchemaExamples: ['#6644ff'],
                }),
              ),
              note: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'A note describing the collection.',
                  jsonSchemaExamples: [null],
                }),
              ),
              display_template: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Text representation of how items from this collection are shown across the system.',
                  jsonSchemaExamples: [null],
                }),
              ),
              hidden: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the collection is hidden from the navigation in the admin app.',
                  jsonSchemaExamples: [false],
                }),
              ),
              singleton: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the collection is treated as a single object.',
                  jsonSchemaExamples: [false],
                }),
              ),
              translation: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Key value pairs of how to show this collection's name in different languages in the admin app.",
                  jsonSchemaExamples: [null],
                }),
              ),
              versioning: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not Content Versioning is enabled for this collection.',
                  jsonSchemaExamples: [false],
                }),
              ),
              archive_field: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'What field holds the archive value.',
                  jsonSchemaExamples: [null],
                }),
              ),
              archive_app_filter: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'What value to use for "archived" items.',
                  jsonSchemaExamples: [null],
                }),
              ),
              archive_value: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'What value to use to "unarchive" items.',
                  jsonSchemaExamples: [null],
                }),
              ),
              unarchive_value: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Whether or not to show the "archived" filter.',
                  jsonSchemaExamples: [null],
                }),
              ),
              sort_field: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The sort field in the collection.',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ description: 'Metadata of the collection.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
