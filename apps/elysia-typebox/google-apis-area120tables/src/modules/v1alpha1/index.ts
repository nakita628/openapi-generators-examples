import { Elysia } from 'elysia'
import {
  BatchCreateRowsRequestSchema,
  BatchCreateRowsResponseSchema,
  BatchDeleteRowsRequestSchema,
  BatchUpdateRowsRequestSchema,
  BatchUpdateRowsResponseSchema,
  ColumnDescriptionSchema,
  CreateRowRequestSchema,
  DateDetailsSchema,
  EmptySchema,
  LabeledItemSchema,
  ListRowsResponseSchema,
  ListTablesResponseSchema,
  ListWorkspacesResponseSchema,
  LookupDetailsSchema,
  RelationshipDetailsSchema,
  RowSchema,
  SavedViewSchema,
  TableSchema,
  UpdateRowRequestSchema,
  WorkspaceSchema,
} from '../../components/schemas'
import { V1alpha1Model } from './model'

export const v1alpha1 = new Elysia()
  .model({
    BatchCreateRowsRequest: BatchCreateRowsRequestSchema,
    BatchCreateRowsResponse: BatchCreateRowsResponseSchema,
    BatchDeleteRowsRequest: BatchDeleteRowsRequestSchema,
    BatchUpdateRowsRequest: BatchUpdateRowsRequestSchema,
    BatchUpdateRowsResponse: BatchUpdateRowsResponseSchema,
    ColumnDescription: ColumnDescriptionSchema,
    CreateRowRequest: CreateRowRequestSchema,
    DateDetails: DateDetailsSchema,
    Empty: EmptySchema,
    LabeledItem: LabeledItemSchema,
    ListRowsResponse: ListRowsResponseSchema,
    ListTablesResponse: ListTablesResponseSchema,
    ListWorkspacesResponse: ListWorkspacesResponseSchema,
    LookupDetails: LookupDetailsSchema,
    RelationshipDetails: RelationshipDetailsSchema,
    Row: RowSchema,
    SavedView: SavedViewSchema,
    Table: TableSchema,
    UpdateRowRequest: UpdateRowRequestSchema,
    Workspace: WorkspaceSchema,
  })
  .get('/v1alpha1/tables', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.area120tablesTablesListQuery,
    response: { 200: 'ListTablesResponse' },
    detail: {
      tags: ['tables'],
      description: 'Lists tables for the user.',
      operationId: 'area120tables.tables.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .get('/v1alpha1/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.area120tablesWorkspacesListQuery,
    response: { 200: 'ListWorkspacesResponse' },
    detail: {
      tags: ['workspaces'],
      description: 'Lists workspaces for the user.',
      operationId: 'area120tables.workspaces.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesWorkspacesGetParams,
    query: V1alpha1Model.area120tablesWorkspacesGetQuery,
    response: { 200: 'Workspace' },
    detail: {
      tags: ['workspaces'],
      description: 'Gets a workspace. Returns NOT_FOUND if the workspace does not exist.',
      operationId: 'area120tables.workspaces.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .delete('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesTablesRowsDeleteParams,
    query: V1alpha1Model.area120tablesTablesRowsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['tables'],
      description: 'Deletes a row.',
      operationId: 'area120tables.tables.rows.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .patch('/v1alpha1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesTablesRowsPatchParams,
    query: V1alpha1Model.area120tablesTablesRowsPatchQuery,
    body: 'Row',
    response: { 200: 'Row' },
    detail: {
      tags: ['tables'],
      description: 'Updates a row.',
      operationId: 'area120tables.tables.rows.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/rows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesTablesRowsListParams,
    query: V1alpha1Model.area120tablesTablesRowsListQuery,
    response: { 200: 'ListRowsResponse' },
    detail: {
      tags: ['tables'],
      description: 'Lists rows in a table. Returns NOT_FOUND if the table does not exist.',
      operationId: 'area120tables.tables.rows.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/rows', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesTablesRowsCreateParams,
    query: V1alpha1Model.area120tablesTablesRowsCreateQuery,
    body: 'Row',
    response: { 200: 'Row' },
    detail: {
      tags: ['tables'],
      description: 'Creates a row.',
      operationId: 'area120tables.tables.rows.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/rows:batchCreate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesTablesRowsBatchCreateParams,
    query: V1alpha1Model.area120tablesTablesRowsBatchCreateQuery,
    body: 'BatchCreateRowsRequest',
    response: { 200: 'BatchCreateRowsResponse' },
    detail: {
      tags: ['tables'],
      description: 'Creates multiple rows.',
      operationId: 'area120tables.tables.rows.batchCreate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/rows:batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesTablesRowsBatchDeleteParams,
    query: V1alpha1Model.area120tablesTablesRowsBatchDeleteQuery,
    body: 'BatchDeleteRowsRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['tables'],
      description: 'Deletes multiple rows.',
      operationId: 'area120tables.tables.rows.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/rows:batchUpdate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.area120tablesTablesRowsBatchUpdateParams,
    query: V1alpha1Model.area120tablesTablesRowsBatchUpdateQuery,
    body: 'BatchUpdateRowsRequest',
    response: { 200: 'BatchUpdateRowsResponse' },
    detail: {
      tags: ['tables'],
      description: 'Updates multiple rows.',
      operationId: 'area120tables.tables.rows.batchUpdate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spreadsheets'],
          Oauth2c: ['https://www.googleapis.com/auth/spreadsheets'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tables'],
          Oauth2c: ['https://www.googleapis.com/auth/tables'],
        },
      ],
    },
  })
