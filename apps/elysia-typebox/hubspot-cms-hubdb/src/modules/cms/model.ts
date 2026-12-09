import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsHubdb202609TablesGetAllTablesQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    contentType: t.Optional(t.String({ example: null })),
    createdAfter: t.Optional(t.Date({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdBefore: t.Optional(t.Date({ example: null })),
    isGetLocalizedSchema: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    updatedAfter: t.Optional(t.Date({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedBefore: t.Optional(t.Date({ example: null })),
  }),
  getCmsHubdb202609TablesDraftGetAllDraftTablesQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    contentType: t.Optional(t.String({ example: null })),
    createdAfter: t.Optional(t.Date({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdBefore: t.Optional(t.Date({ example: null })),
    isGetLocalizedSchema: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    updatedAfter: t.Optional(t.Date({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedBefore: t.Optional(t.Date({ example: null })),
  }),
  getCmsHubdb202609TablesTableIdOrNameGetTableDetailsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameGetTableDetailsQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    includeForeignIds: t.Optional(t.Boolean({ example: null })),
    isGetLocalizedSchema: t.Optional(t.Boolean({ example: null })),
  }),
  deleteCmsHubdb202609TablesTableIdOrNameArchiveTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameDraftGetDraftTableDetailsByIdParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameDraftGetDraftTableDetailsByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    includeForeignIds: t.Optional(t.Boolean({ example: null })),
    isGetLocalizedSchema: t.Optional(t.Boolean({ example: null })),
  }),
  patchCmsHubdb202609TablesTableIdOrNameDraftUpdateDraftTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  patchCmsHubdb202609TablesTableIdOrNameDraftUpdateDraftTableQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    includeForeignIds: t.Optional(t.Boolean({ example: null })),
    isGetLocalizedSchema: t.Optional(t.Boolean({ example: null })),
  }),
  postCmsHubdb202609TablesTableIdOrNameDraftCloneCloneDraftTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameDraftExportExportDraftTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameDraftExportExportDraftTableQuery: t.Object({
    format: t.Optional(t.String({ example: null })),
  }),
  postCmsHubdb202609TablesTableIdOrNameDraftImportImportDraftTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameDraftImportImportDraftTableBody: t.Form(
    {
      config: t.Optional(t.String({ example: null })),
      file: t.Optional(t.File({ example: null })),
    },
    { example: null },
  ),
  postCmsHubdb202609TablesTableIdOrNameDraftPublishPublishDraftTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameDraftPublishPublishDraftTableQuery: t.Object({
    includeForeignIds: t.Optional(t.Boolean({ example: null })),
  }),
  postCmsHubdb202609TablesTableIdOrNameDraftResetResetDraftTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameDraftResetResetDraftTableQuery: t.Object({
    includeForeignIds: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsHubdb202609TablesTableIdOrNameExportExportTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameExportExportTableQuery: t.Object({
    format: t.Optional(t.String({ example: null })),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsGetTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsGetTableRowsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsCreateTableRowParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsBatchReadReadTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsDraftReadDraftTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsDraftReadDraftTableRowsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneCloneDraftTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateCreateDraftTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgePurgeDraftTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadReadDraftTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceReplaceDraftTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateUpdateDraftTableRowsParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdGetTableRowParams: t.Object({
    rowId: t.String({ pattern: '\\d+', example: null }),
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdGetTableRowQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftGetDraftTableRowByIdParams: t.Object({
    rowId: t.String({ pattern: '\\d+', example: null }),
    tableIdOrName: t.String({ example: null }),
  }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftGetDraftTableRowByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftReplaceDraftTableRowParams: t.Object({
    rowId: t.String({ pattern: '\\d+', example: null }),
    tableIdOrName: t.String({ example: null }),
  }),
  deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftPurgeDraftTableRowParams: t.Object({
    rowId: t.String({ pattern: '\\d+', example: null }),
    tableIdOrName: t.String({ example: null }),
  }),
  patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftUpdateDraftTableRowParams: t.Object({
    rowId: t.String({ pattern: '\\d+', example: null }),
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneCloneDraftTableRowParams: t.Object({
    rowId: t.String({ pattern: '\\d+', example: null }),
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneCloneDraftTableRowQuery: t.Object({
    name: t.Optional(t.String({ example: null })),
  }),
  postCmsHubdb202609TablesTableIdOrNameUnpublishUnpublishTableParams: t.Object({
    tableIdOrName: t.String({ example: null }),
  }),
  postCmsHubdb202609TablesTableIdOrNameUnpublishUnpublishTableQuery: t.Object({
    includeForeignIds: t.Optional(t.Boolean({ example: null })),
  }),
  deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdRemoveTableVersionParams: t.Object({
    tableIdOrName: t.String({ example: null }),
    versionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }
