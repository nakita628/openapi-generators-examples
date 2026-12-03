import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RowSchema,
  SearchOutputSchema,
  RowOutputSchema,
  TableSchema,
  TableOutputSchema,
  TableSearchSchema,
  RowSearchSchema,
  NameSearchSchema,
} from '../components'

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

export const tablesHandler = new Hono()
  .post(
    '/tables/:tableId/rows',
    describeRoute({
      operationId: 'rowCreate',
      summary: 'Create a row',
      description: 'Creates a row within the specified table.',
      tags: ['rows'],
      responses: {
        '200': {
          description:
            'Returns the created row, including the ID which has been generated for it. This can be found in the Budibase portal, viewed under the developer information.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RowOutputSchema)),
              examples: { row: { $ref: '#/components/examples/row' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tableId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(RowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId/rows/:rowId',
    describeRoute({
      operationId: 'rowGetById',
      summary: 'Retrieve a row',
      description:
        'This gets a single row, it will be enriched with the full related rows, rather than the squashed "primaryDisplay" format returned by the search endpoint.',
      tags: ['rows'],
      responses: {
        '200': {
          description: 'Returns the retrieved row.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RowOutputSchema)),
              examples: { enrichedRow: { $ref: '#/components/examples/enrichedRow' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tableId: Type.String(), rowId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId/rows/:rowId',
    describeRoute({
      operationId: 'rowUpdate',
      summary: 'Update a row',
      description: 'Updates a row within the specified table.',
      tags: ['rows'],
      responses: {
        '200': {
          description: 'Returns the created row, including the ID which has been generated for it.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RowOutputSchema)),
              examples: { row: { $ref: '#/components/examples/row' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tableId: Type.String(), rowId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(RowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId/rows/:rowId',
    describeRoute({
      operationId: 'rowDestroy',
      summary: 'Delete a row',
      description: 'Deletes a row within the specified table.',
      tags: ['rows'],
      responses: {
        '200': {
          description: 'Returns the deleted row, including the ID which has been generated for it.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RowOutputSchema)),
              examples: { row: { $ref: '#/components/examples/row' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tableId: Type.String(), rowId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:tableId/rows/search',
    describeRoute({
      operationId: 'rowSearch',
      summary: 'Search for rows',
      tags: ['rows'],
      responses: {
        '200': {
          description:
            'The response will contain an array of rows that match the search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchOutputSchema)),
              examples: { search: { $ref: '#/components/examples/rows' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tableId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(RowSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables',
    describeRoute({
      operationId: 'tableCreate',
      summary: 'Create a table',
      description: 'Create a table, this could be internal or external.',
      tags: ['tables'],
      responses: {
        '200': {
          description:
            'Returns the created table, including the ID which has been generated for it. This can be internal or external datasources.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TableOutputSchema)),
              examples: { table: { $ref: '#/components/examples/table' } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(TableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId',
    describeRoute({
      operationId: 'tableGetById',
      summary: 'Retrieve a table',
      description: 'Lookup a table, this could be internal or external.',
      tags: ['tables'],
      responses: {
        '200': {
          description: 'Returns the retrieved table.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TableOutputSchema)),
              examples: { table: { $ref: '#/components/examples/table' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tableId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId',
    describeRoute({
      operationId: 'tableUpdate',
      summary: 'Update a table',
      description: 'Update a table, this could be internal or external.',
      tags: ['tables'],
      responses: {
        '200': {
          description: 'Returns the updated table.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TableOutputSchema)),
              examples: { table: { $ref: '#/components/examples/table' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tableId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(TableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId',
    describeRoute({
      operationId: 'tableDestroy',
      summary: 'Delete a table',
      description: 'Delete a table, this could be internal or external.',
      tags: ['tables'],
      responses: {
        '200': {
          description: 'Returns the deleted table.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TableOutputSchema)),
              examples: { table: { $ref: '#/components/examples/table' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tableId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/search',
    describeRoute({
      operationId: 'tableSearch',
      summary: 'Search for tables',
      description:
        'Based on table properties (currently only name) search for tables. This could be an internal or an external table.',
      tags: ['tables'],
      responses: {
        '200': {
          description: 'Returns the found tables, based on the search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TableSearchSchema)),
              examples: { tables: { $ref: '#/components/examples/tables' } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
