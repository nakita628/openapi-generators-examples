import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(50),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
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
    validator('param', z.object({ full_name: z.string() })),
    validator(
      'query',
      z.object({
        read_streaming_table_as_managed: z.stringbool().default(true).exactOptional(),
        read_materialized_view_as_managed: z.stringbool().default(true).exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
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
    validator('param', z.object({ full_name: z.string() })),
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
    validator('param', z.object({ full_name: z.string() })),
    validator('json', UpdateTableSchema),
    (c) => { throw new Error('Not implemented') },
  )
