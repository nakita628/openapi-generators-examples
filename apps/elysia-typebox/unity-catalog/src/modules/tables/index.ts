import { Elysia } from 'elysia'
import {
  ColumnInfoSchema,
  ColumnTypeNameSchema,
  CreateTableSchema,
  DataSourceFormatSchema,
  DependencySchema,
  DependencyListSchema,
  FunctionDependencySchema,
  ListTablesResponseSchema,
  SecurablePropertiesMapSchema,
  TableDependencySchema,
  TableInfoSchema,
  TableTypeSchema,
  UpdateTableSchema,
} from '../../components/schemas'
import { TablesModel } from './model'

export const tables = new Elysia()
  .model({
    ColumnInfo: ColumnInfoSchema,
    ColumnTypeName: ColumnTypeNameSchema,
    CreateTable: CreateTableSchema,
    DataSourceFormat: DataSourceFormatSchema,
    Dependency: DependencySchema,
    DependencyList: DependencyListSchema,
    FunctionDependency: FunctionDependencySchema,
    ListTablesResponse: ListTablesResponseSchema,
    SecurablePropertiesMap: SecurablePropertiesMapSchema,
    TableDependency: TableDependencySchema,
    TableInfo: TableInfoSchema,
    TableType: TableTypeSchema,
    UpdateTable: UpdateTableSchema,
  })
  .get('/tables', ({ query }) => { throw new Error('Not implemented') }, {
    query: TablesModel.listTablesQuery,
    response: { 200: 'ListTablesResponse' },
    detail: {
      tags: ['Tables'],
      summary: 'List tables',
      description:
        'Gets the list of all available tables under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      operationId: 'listTables',
    },
  })
  .post('/tables', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTable',
    response: { 200: 'TableInfo' },
    detail: {
      tags: ['Tables'],
      summary:
        'Create a table. Only external table creation is supported.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new external table instance.\nWARNING: This API is experimental and will change in future versions.\n',
      operationId: 'createTable',
    },
  })
  .get('/tables/:full_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.getTableParams,
    query: TablesModel.getTableQuery,
    response: { 200: 'TableInfo' },
    detail: {
      tags: ['Tables'],
      summary: 'Get a table',
      description: 'Gets a table for a specific catalog and schema.\n',
      operationId: 'getTable',
    },
  })
  .delete('/tables/:full_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: TablesModel.deleteTableParams,
    response: { 200: TablesModel.deleteTableResponse200 },
    detail: {
      tags: ['Tables'],
      summary: 'Delete a table',
      description: 'Deletes a table from the specified parent catalog and schema.\n',
      operationId: 'deleteTable',
    },
  })
  .patch('/tables/:full_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.updateTableParams,
    body: 'UpdateTable',
    response: { 200: 'TableInfo' },
    detail: {
      tags: ['Tables'],
      summary: 'Update a table owner',
      description: 'Transfers ownership of a table or view to an existing user.',
      operationId: 'updateTable',
    },
  })
