import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TableInfoSchema,
  CreateTableSchema,
  ListTablesResponseSchema,
  UpdateTableSchema,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTablesResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.String,
          schema_name: Schema.String,
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableInfoSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateTableSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          read_streaming_table_as_managed: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          read_materialized_view_as_managed: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TableInfoSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ full_name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateTableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
