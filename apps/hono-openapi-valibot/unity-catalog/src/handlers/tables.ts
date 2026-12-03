import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(ListTablesResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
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
          content: { 'application/json': { schema: resolver(TableInfoSchema) } },
        },
      },
    }),
    validator('json', CreateTableSchema),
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
          content: { 'application/json': { schema: resolver(TableInfoSchema) } },
        },
      },
    }),
    validator('param', v.object({ full_name: v.string() })),
    validator(
      'query',
      v.object({
        read_streaming_table_as_managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        read_materialized_view_as_managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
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
    validator('param', v.object({ full_name: v.string() })),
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
          content: { 'application/json': { schema: resolver(TableInfoSchema) } },
        },
      },
    }),
    validator('param', v.object({ full_name: v.string() })),
    validator('json', UpdateTableSchema),
    (c) => { throw new Error('Not implemented') },
  )
