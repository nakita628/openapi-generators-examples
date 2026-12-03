import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        catalog_name: 'string',
        schema_name: 'string',
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
          ),
        'page_token?': 'string',
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ full_name: 'string' })),
    validator(
      'query',
      type({
        'read_streaming_table_as_managed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'read_materialized_view_as_managed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ full_name: 'string' })),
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
    validator('param', type({ full_name: 'string' })),
    validator('json', UpdateTableSchema),
    (c) => { throw new Error('Not implemented') },
  )
