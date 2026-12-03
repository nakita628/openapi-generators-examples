import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TableInfoSchema,
  CreateTableSchema,
  ListTablesResponseSchema,
  UpdateTableSchema,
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
  .get(
    '/tables',
    describeRoute({
      tags: ['Tables'],
      operationId: 'listTables',
      summary: 'List tables',
      description:
        'Gets the list of all available tables under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The tables list was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListTablesResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalog_name: Type.String(),
          schema_name: Type.String(),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          include_browse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables',
    describeRoute({
      operationId: 'createTable',
      summary:
        'Create a table. Only external table creation is supported.\nWARNING: This API is experimental and will change in future versions.\n',
      tags: ['Tables'],
      description:
        'Creates a new external table instance.\nWARNING: This API is experimental and will change in future versions.\n',
      responses: {
        '200': {
          description: 'The new external table was successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TableInfoSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateTableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:full_name',
    describeRoute({
      tags: ['Tables'],
      operationId: 'getTable',
      summary: 'Get a table',
      description: 'Gets a table for a specific catalog and schema.\n',
      responses: {
        '200': {
          description: 'The table was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TableInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          read_streaming_table_as_managed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          read_materialized_view_as_managed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_browse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:full_name',
    describeRoute({
      tags: ['Tables'],
      operationId: 'deleteTable',
      summary: 'Delete a table',
      description: 'Deletes a table from the specified parent catalog and schema.\n',
      responses: {
        '200': {
          description: 'The table was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tables/:full_name',
    describeRoute({
      tags: ['Tables'],
      operationId: 'updateTable',
      summary: 'Update a table owner',
      description: 'Transfers ownership of a table or view to an existing user.',
      responses: {
        '200': {
          description: 'The table owner was successfully updated.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TableInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateTableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
