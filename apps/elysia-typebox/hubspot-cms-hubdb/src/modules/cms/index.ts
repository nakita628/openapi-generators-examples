import { Elysia, t } from 'elysia'
import {
  BatchInputHubDbTableRowBatchCloneRequestSchema,
  BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
  BatchInputHubDbTableRowV3RequestSchema,
  BatchInputStringSchema,
  BatchResponseHubDbTableRowV3Schema,
  BatchResponseHubDbTableRowV3WithErrorsSchema,
  BoundedNextPageSchema,
  BoundedPagingSchema,
  CollectionResponseWithTotalHubDbTableV3Schema,
  ColumnSchema,
  ColumnRequestSchema,
  ErrorSchema,
  ErrorDetailSchema,
  ForeignIdSchema,
  HubDbTableCloneRequestSchema,
  HubDbTableRowBatchCloneRequestSchema,
  HubDbTableRowV3Schema,
  HubDbTableRowV3BatchUpdateRequestSchema,
  HubDbTableRowV3RequestSchema,
  HubDbTableV3Schema,
  HubDbTableV3RequestSchema,
  ImportResultSchema,
  NextPageSchema,
  OptionSchema,
  PagingSchema,
  PreviousPageSchema,
  RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
  SimpleUserSchema,
  StandardErrorSchema,
  StreamingCollectionResponseWithTotalHubDbTableRowV3Schema,
  UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
  VariantSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    BatchInputHubDbTableRowBatchCloneRequest: BatchInputHubDbTableRowBatchCloneRequestSchema,
    BatchInputHubDbTableRowV3BatchUpdateRequest: BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
    BatchInputHubDbTableRowV3Request: BatchInputHubDbTableRowV3RequestSchema,
    BatchInputString: BatchInputStringSchema,
    BatchResponseHubDbTableRowV3: BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrors: BatchResponseHubDbTableRowV3WithErrorsSchema,
    BoundedNextPage: BoundedNextPageSchema,
    BoundedPaging: BoundedPagingSchema,
    CollectionResponseWithTotalHubDbTableV3: CollectionResponseWithTotalHubDbTableV3Schema,
    Column: ColumnSchema,
    ColumnRequest: ColumnRequestSchema,
    Error: ErrorSchema,
    ErrorDetail: ErrorDetailSchema,
    ForeignId: ForeignIdSchema,
    HubDbTableCloneRequest: HubDbTableCloneRequestSchema,
    HubDbTableRowBatchCloneRequest: HubDbTableRowBatchCloneRequestSchema,
    HubDbTableRowV3: HubDbTableRowV3Schema,
    HubDbTableRowV3BatchUpdateRequest: HubDbTableRowV3BatchUpdateRequestSchema,
    HubDbTableRowV3Request: HubDbTableRowV3RequestSchema,
    HubDbTableV3: HubDbTableV3Schema,
    HubDbTableV3Request: HubDbTableV3RequestSchema,
    ImportResult: ImportResultSchema,
    NextPage: NextPageSchema,
    Option: OptionSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    RandomAccessCollectionResponseWithTotalHubDbTableRowV3:
      RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
    SimpleUser: SimpleUserSchema,
    StandardError: StandardErrorSchema,
    StreamingCollectionResponseWithTotalHubDbTableRowV3:
      StreamingCollectionResponseWithTotalHubDbTableRowV3Schema,
    UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3:
      UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
    Variant: VariantSchema,
  })
  .get('/cms/hubdb/2026-09/tables', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsHubdb202609TablesGetAllTablesQuery,
    response: { 200: 'CollectionResponseWithTotalHubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Get all published tables',
      description:
        'Returns the details for the published version of each table defined in an account, including column definitions.',
      operationId: 'get-/cms/hubdb/2026-09/tables_getAllTables',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.read'] }],
    },
  })
  .post('/cms/hubdb/2026-09/tables', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HubDbTableV3Request',
    response: { 201: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Create a new table',
      description:
        'Creates a new draft HubDB table given a JSON schema. The table name and label should be unique for each account.',
      operationId: 'post-/cms/hubdb/2026-09/tables_createTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.write'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/draft', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsHubdb202609TablesDraftGetAllDraftTablesQuery,
    response: { 200: 'CollectionResponseWithTotalHubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Return all draft tables',
      description:
        'Returns the details for each draft table defined in the specified account, including column definitions.',
      operationId: 'get-/cms/hubdb/2026-09/tables/draft_getAllDraftTables',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.read'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameGetTableDetailsParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameGetTableDetailsQuery,
    response: { 200: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Get details of a published table',
      description:
        "Returns the details for the published version of the specified table. This will include the definitions for the columns in the table and the number of rows in the table.\n\n**Note:** This endpoint can be accessed without any authentication if the table is set to be allowed for public access. To do so, you'll need to include the HubSpot account ID in a `portalId` query parameter.",
      operationId: 'get-/cms/hubdb/2026-09/tables/{tableIdOrName}_getTableDetails',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.read'] }],
    },
  })
  .delete('/cms/hubdb/2026-09/tables/:tableIdOrName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsHubdb202609TablesTableIdOrNameArchiveTableParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Archive a table',
      description:
        'Archive (soft delete) an existing HubDB table. This archives both the published and draft versions.',
      operationId: 'delete-/cms/hubdb/2026-09/tables/{tableIdOrName}_archiveTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.write'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName/draft', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameDraftGetDraftTableDetailsByIdParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameDraftGetDraftTableDetailsByIdQuery,
    response: { 200: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Get details for a draft table',
      description:
        'Get the details for the draft version of a specific HubDB table. This will include the definitions for the columns in the table and the number of rows in the table.',
      operationId: 'get-/cms/hubdb/2026-09/tables/{tableIdOrName}/draft_getDraftTableDetailsById',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.read'] }],
    },
  })
  .patch('/cms/hubdb/2026-09/tables/:tableIdOrName/draft', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsHubdb202609TablesTableIdOrNameDraftUpdateDraftTableParams,
    query: CmsModel.patchCmsHubdb202609TablesTableIdOrNameDraftUpdateDraftTableQuery,
    body: 'HubDbTableV3Request',
    response: { 200: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Update an existing table',
      description:
        'Update an existing HubDB table. You can use this endpoint to add or remove columns to the table as well as restore an archived table. Tables updated using the endpoint will only modify the draft verion of the table. Use the `/publish` endpoint to push all the changes to the published version. To restore a table, include the query parameter `archived=true` and `"archived": false` in the json body.\n**Note:** You need to include all the columns in the input when you are adding/removing/updating a column. If you do not include an already existing column in the request, it will be deleted.',
      operationId: 'patch-/cms/hubdb/2026-09/tables/{tableIdOrName}/draft_updateDraftTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.write'] }],
    },
  })
  .post('/cms/hubdb/2026-09/tables/:tableIdOrName/draft/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsHubdb202609TablesTableIdOrNameDraftCloneCloneDraftTableParams,
    body: 'HubDbTableCloneRequest',
    response: { 200: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Clone a table',
      description:
        'Clone an existing HubDB table. The `newName` and `newLabel` of the new table can be sent as JSON in the request body. This will create the cloned table as a draft.',
      operationId: 'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/clone_cloneDraftTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.write'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName/draft/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameDraftExportExportDraftTableParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameDraftExportExportDraftTableQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Export a draft table',
      description: 'Exports the draft version of a table to CSV / EXCEL format.',
      operationId: 'get-/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/export_exportDraftTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
    },
  })
  .post('/cms/hubdb/2026-09/tables/:tableIdOrName/draft/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsHubdb202609TablesTableIdOrNameDraftImportImportDraftTableParams,
    body: CmsModel.postCmsHubdb202609TablesTableIdOrNameDraftImportImportDraftTableBody,
    response: { 200: 'ImportResult', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Import data into draft table',
      description:
        'Import the contents of a CSV file into an existing HubDB table. The data will always be imported into the draft version of the table. Use the `/publish` endpoint to push these changes to the published version.\nThis endpoint takes a multi-part POST request. The first part will be a set of JSON-formatted options for the import and you can specify this with the name as `config`.  The second part will be the CSV file you want to import and you can specify this with the name as `file`. Refer the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#importing-tables) to check the details and format of the JSON-formatted options for the import.',
      operationId: 'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/import_importDraftTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
    },
  })
  .post('/cms/hubdb/2026-09/tables/:tableIdOrName/draft/publish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsHubdb202609TablesTableIdOrNameDraftPublishPublishDraftTableParams,
    query: CmsModel.postCmsHubdb202609TablesTableIdOrNameDraftPublishPublishDraftTableQuery,
    response: { 200: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Publish a table from draft',
      description:
        'Publishes the table by copying the data and table schema changes from draft version to the published version, meaning any website pages using data from the table will be updated.',
      operationId: 'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/publish_publishDraftTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.publish'] }],
    },
  })
  .post('/cms/hubdb/2026-09/tables/:tableIdOrName/draft/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsHubdb202609TablesTableIdOrNameDraftResetResetDraftTableParams,
    query: CmsModel.postCmsHubdb202609TablesTableIdOrNameDraftResetResetDraftTableQuery,
    response: { 200: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Reset a draft table',
      description:
        'Replaces the data in the draft version of the table with values from the published version. Any unpublished changes in the draft will be lost after this call is made.',
      operationId: 'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/draft/reset_resetDraftTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameExportExportTableParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameExportExportTableQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Export a published version of a table',
      description: 'Exports the published version of a table in a specified format.',
      operationId: 'get-/cms/hubdb/2026-09/tables/{tableIdOrName}/export_exportTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName/rows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsGetTableRowsParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsGetTableRowsQuery,
    response: { 200: 'UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3', default: t.Void() },
    detail: {
      tags: ['Rows'],
      summary: 'Get rows for a table',
      description:
        'Returns a set of rows in the published version of the specified table. Row results can be filtered and sorted. Filtering and sorting options will be sent as query parameters to the API request. For example, by adding the query parameters `column1__gt=5&sort=-column1`, API returns the rows with values for column `column1` greater than 5 and in the descending order of `column1` values. Refer to the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#filtering-and-sorting-table-rows) for detailed filtering and sorting options.\n**Note:** This endpoint can be accessed without any authentication, if the table is set to be allowed for public access.',
      operationId: 'get-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows_getTableRows',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
    },
  })
  .post('/cms/hubdb/2026-09/tables/:tableIdOrName/rows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsCreateTableRowParams,
    body: 'HubDbTableRowV3Request',
    response: { 201: 'HubDbTableRowV3', default: t.Void() },
    detail: {
      tags: ['Rows'],
      summary: 'Add a new row to a table',
      description:
        'Add a new row to a HubDB table. New rows will be added to the draft version of the table. Use the `/publish` endpoint to push these changes to published version.',
      operationId: 'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows_createTableRow',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
    },
  })
  .post('/cms/hubdb/2026-09/tables/:tableIdOrName/rows/batch/read', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsBatchReadReadTableRowsParams,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponseHubDbTableRowV3',
      207: 'BatchResponseHubDbTableRowV3WithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Rows'],
      summary: 'Get a set of rows',
      description:
        'Returns rows in the published version of the specified table, given a set of row IDs.\n**Note:** This endpoint can be accessed without any authentication if the table is set to be allowed for public access.',
      operationId: 'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/batch/read_readTableRows',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsDraftReadDraftTableRowsParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsDraftReadDraftTableRowsQuery,
    response: { 200: 'UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Get rows from draft table',
      description:
        'Returns rows in the draft version of the specified table. Row results can be filtered and sorted. Filtering and sorting options will be sent as query parameters to the API request. For example, by adding the query parameters `column1__gt=5&sort=-column1`, API returns the rows with values for column `column1` greater than 5 and in the descending order of `column1` values. Refer to the [overview section](https://developers.hubspot.com/docs/api/cms/hubdb#filtering-and-sorting-table-rows) for detailed filtering and sorting options.',
      operationId: 'get-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft_readDraftTableRows',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
    },
  })
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/clone',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneCloneDraftTableRowsParams,
      body: 'BatchInputHubDbTableRowBatchCloneRequest',
      response: { 200: 'BatchResponseHubDbTableRowV3', default: t.Void() },
      detail: {
        tags: ['Rows'],
        summary: 'Clone rows in batch',
        description:
          'Clones rows in the draft version of the specified table, given a set of row ids. Maximum of 100 row ids per call.',
        operationId:
          'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/clone_cloneDraftTableRows',
        security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
      },
    },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/create',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateCreateDraftTableRowsParams,
      body: 'BatchInputHubDbTableRowV3Request',
      response: {
        201: 'BatchResponseHubDbTableRowV3',
        207: 'BatchResponseHubDbTableRowV3WithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Rows'],
        summary: 'Create rows in batch',
        description:
          'Creates rows in the draft version of the specified table, given an array of row objects. Maximum of 100 row object per call. See the overview section for more details with an example.',
        operationId:
          'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/create_createDraftTableRows',
        security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
      },
    },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/purge',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgePurgeDraftTableRowsParams,
      body: 'BatchInputString',
      response: { 204: t.Void(), 207: 'BatchResponseHubDbTableRowV3WithErrors', default: t.Void() },
      detail: {
        tags: ['Rows'],
        summary: 'Permanently deletes rows',
        description:
          'Permanently deletes rows from the draft version of the table, given a set of row IDs. Maximum of 100 row IDs per call.',
        operationId:
          'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/purge_purgeDraftTableRows',
        security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
      },
    },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/read',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadReadDraftTableRowsParams,
      body: 'BatchInputString',
      response: {
        200: 'BatchResponseHubDbTableRowV3',
        207: 'BatchResponseHubDbTableRowV3WithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Rows'],
        summary: 'Get a set of rows from draft table',
        description:
          'Returns rows in the draft version of the specified table, given a set of row IDs.',
        operationId:
          'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/read_readDraftTableRows',
        security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
      },
    },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/replace',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceReplaceDraftTableRowsParams,
      body: 'BatchInputHubDbTableRowV3BatchUpdateRequest',
      response: {
        200: 'BatchResponseHubDbTableRowV3',
        207: 'BatchResponseHubDbTableRowV3WithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Rows'],
        summary: 'Replace rows in batch in draft table',
        description:
          'Replaces multiple rows as a batch in the draft version of the table, with a maximum of 100 rows per call. See the endpoint `PUT /tables/{tableIdOrName}/rows/{rowId}/draft` for details on updating a single row.',
        operationId:
          'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/replace_replaceDraftTableRows',
        security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
      },
    },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/update',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateUpdateDraftTableRowsParams,
      body: 'BatchInputHubDbTableRowV3BatchUpdateRequest',
      response: {
        200: 'BatchResponseHubDbTableRowV3',
        207: 'BatchResponseHubDbTableRowV3WithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Rows'],
        summary: 'Update rows in batch in draft table',
        description:
          'Updates multiple rows as a batch in the draft version of the table, with a maximum of 100 rows per call. See the endpoint `PATCH /tables/{tableIdOrName}/rows/{rowId}/draft` for details on updating a single row.',
        operationId:
          'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/draft/batch/update_updateDraftTableRows',
        security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
      },
    },
  )
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsRowIdGetTableRowParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsRowIdGetTableRowQuery,
    response: { 200: 'HubDbTableRowV3', default: t.Void() },
    detail: {
      tags: ['Rows'],
      summary: 'Get a table row',
      description:
        'Get a single row by ID from the published version of a table.\n**Note:** This endpoint can be accessed without any authentication, if the table is set to be allowed for public access.',
      operationId: 'get-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}_getTableRow',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
    },
  })
  .get('/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftGetDraftTableRowByIdParams,
    query: CmsModel.getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftGetDraftTableRowByIdQuery,
    response: { 200: 'HubDbTableRowV3', default: t.Void() },
    detail: {
      tags: ['Rows'],
      summary: 'Get a row from the draft table',
      description: "Get a single row by ID from a table's draft version.",
      operationId:
        'get-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft_getDraftTableRowById',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.read'] }],
    },
  })
  .put('/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftReplaceDraftTableRowParams,
    body: 'HubDbTableRowV3Request',
    response: { 200: 'HubDbTableRowV3', default: t.Void() },
    detail: {
      tags: ['Rows'],
      summary: 'Replaces an existing row',
      description:
        'Replace a single row in the draft version of a table. All column values must be specified. If a column has a value in the target table and this request doesn\'t define that value, it will be deleted.\nSee the "Create a row" endpoint for instructions on how to format the JSON row definitions.',
      operationId:
        'put-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft_replaceDraftTableRow',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
    },
  })
  .delete('/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftPurgeDraftTableRowParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Rows'],
      summary: 'Permanently deletes a row',
      description: "Permanently deletes a row from a table's draft version.",
      operationId:
        'delete-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft_purgeDraftTableRow',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
    },
  })
  .patch('/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftUpdateDraftTableRowParams,
    body: 'HubDbTableRowV3Request',
    response: { 200: 'HubDbTableRowV3', default: t.Void() },
    detail: {
      tags: ['Rows'],
      summary: 'Updates an existing row',
      description:
        'Partially update a single row in the table\'s draft version.\nAll the column values need not be specified. Only the columns or fields that needs to be modified can be specified.\nSee the "Create a row" endpoint for instructions on how to format the JSON row definitions.',
      operationId:
        'patch-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft_updateDraftTableRow',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
    },
  })
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft/clone',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneCloneDraftTableRowParams,
      query:
        CmsModel.postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneCloneDraftTableRowQuery,
      response: { 200: 'HubDbTableRowV3', default: t.Void() },
      detail: {
        tags: ['Rows'],
        summary: 'Clone a row',
        description: 'Clones a single row in the draft version of a table.',
        operationId:
          'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/rows/{rowId}/draft/clone_cloneDraftTableRow',
        security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.rows.write'] }],
      },
    },
  )
  .post('/cms/hubdb/2026-09/tables/:tableIdOrName/unpublish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsHubdb202609TablesTableIdOrNameUnpublishUnpublishTableParams,
    query: CmsModel.postCmsHubdb202609TablesTableIdOrNameUnpublishUnpublishTableQuery,
    response: { 200: 'HubDbTableV3', default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Unpublish a table',
      description:
        'Unpublishes the table, meaning any website pages using data from the table will not render any data.',
      operationId: 'post-/cms/hubdb/2026-09/tables/{tableIdOrName}/unpublish_unpublishTable',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.publish'] }],
    },
  })
  .delete('/cms/hubdb/2026-09/tables/:tableIdOrName/versions/:versionId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      CmsModel.deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdRemoveTableVersionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Delete a table version',
      description: 'Delete a specific version of a table',
      operationId:
        'delete-/cms/hubdb/2026-09/tables/{tableIdOrName}/versions/{versionId}_removeTableVersion',
      security: [{ oauth2: ['hubdb'] }, { oauth2: ['hubdb.tables.write'] }],
    },
  })
