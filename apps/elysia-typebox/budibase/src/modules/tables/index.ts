import { Elysia } from 'elysia'
import {
  NameSearchSchema,
  RowSchema,
  RowOutputSchema,
  RowSearchSchema,
  SearchOutputSchema,
  TableSchema,
  TableOutputSchema,
  TableSearchSchema,
} from '../../components/schemas'
import { TablesModel } from './model'

export const tables = new Elysia()
  .model({
    NameSearch: NameSearchSchema,
    Row: RowSchema,
    RowOutput: RowOutputSchema,
    RowSearch: RowSearchSchema,
    SearchOutput: SearchOutputSchema,
    Table: TableSchema,
    TableOutput: TableOutputSchema,
    TableSearch: TableSearchSchema,
  })
  .post('/tables/:tableId/rows', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.rowCreateParams,
    headers: TablesModel.rowCreateHeaders,
    body: 'Row',
    response: { 200: 'RowOutput' },
    detail: {
      tags: ['rows'],
      summary: 'Create a row',
      description: 'Creates a row within the specified table.',
      operationId: 'rowCreate',
    },
  })
  .get('/tables/:tableId/rows/:rowId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TablesModel.rowGetByIdParams,
    headers: TablesModel.rowGetByIdHeaders,
    response: { 200: 'RowOutput' },
    detail: {
      tags: ['rows'],
      summary: 'Retrieve a row',
      description:
        'This gets a single row, it will be enriched with the full related rows, rather than the squashed "primaryDisplay" format returned by the search endpoint.',
      operationId: 'rowGetById',
    },
  })
  .put('/tables/:tableId/rows/:rowId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.rowUpdateParams,
    headers: TablesModel.rowUpdateHeaders,
    body: 'Row',
    response: { 200: 'RowOutput' },
    detail: {
      tags: ['rows'],
      summary: 'Update a row',
      description: 'Updates a row within the specified table.',
      operationId: 'rowUpdate',
    },
  })
  .delete('/tables/:tableId/rows/:rowId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TablesModel.rowDestroyParams,
    headers: TablesModel.rowDestroyHeaders,
    response: { 200: 'RowOutput' },
    detail: {
      tags: ['rows'],
      summary: 'Delete a row',
      description: 'Deletes a row within the specified table.',
      operationId: 'rowDestroy',
    },
  })
  .post('/tables/:tableId/rows/search', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.rowSearchParams,
    headers: TablesModel.rowSearchHeaders,
    body: 'RowSearch',
    response: { 200: 'SearchOutput' },
    detail: { tags: ['rows'], summary: 'Search for rows', operationId: 'rowSearch' },
  })
  .post('/tables', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TablesModel.tableCreateHeaders,
    body: 'Table',
    response: { 200: 'TableOutput' },
    detail: {
      tags: ['tables'],
      summary: 'Create a table',
      description: 'Create a table, this could be internal or external.',
      operationId: 'tableCreate',
    },
  })
  .get('/tables/:tableId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tableGetByIdParams,
    headers: TablesModel.tableGetByIdHeaders,
    response: { 200: 'TableOutput' },
    detail: {
      tags: ['tables'],
      summary: 'Retrieve a table',
      description: 'Lookup a table, this could be internal or external.',
      operationId: 'tableGetById',
    },
  })
  .put('/tables/:tableId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tableUpdateParams,
    headers: TablesModel.tableUpdateHeaders,
    body: 'Table',
    response: { 200: 'TableOutput' },
    detail: {
      tags: ['tables'],
      summary: 'Update a table',
      description: 'Update a table, this could be internal or external.',
      operationId: 'tableUpdate',
    },
  })
  .delete('/tables/:tableId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TablesModel.tableDestroyParams,
    headers: TablesModel.tableDestroyHeaders,
    response: { 200: 'TableOutput' },
    detail: {
      tags: ['tables'],
      summary: 'Delete a table',
      description: 'Delete a table, this could be internal or external.',
      operationId: 'tableDestroy',
    },
  })
  .post('/tables/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TablesModel.tableSearchHeaders,
    body: 'NameSearch',
    response: { 200: 'TableSearch' },
    detail: {
      tags: ['tables'],
      summary: 'Search for tables',
      description:
        'Based on table properties (currently only name) search for tables. This could be an internal or an external table.',
      operationId: 'tableSearch',
    },
  })
