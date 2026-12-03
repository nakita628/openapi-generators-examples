import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmLists202609Query: t.Object({
    includeFilters: t.Optional(t.Boolean({ example: null, default: false })),
    listIds: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  getCrmLists202609FoldersQuery: t.Object({
    folderId: t.Optional(t.String({ example: null, default: '0' })),
  }),
  deleteCrmLists202609FoldersFolderIdParams: t.Object({ folderId: t.String({ example: null }) }),
  putCrmLists202609FoldersFolderIdMoveNewParentFolderIdParams: t.Object({
    folderId: t.String({ example: null }),
    newParentFolderId: t.String({ example: null }),
  }),
  putCrmLists202609FoldersFolderIdRenameParams: t.Object({ folderId: t.String({ example: null }) }),
  putCrmLists202609FoldersFolderIdRenameQuery: t.Object({
    newFolderName: t.Optional(t.String({ example: null })),
  }),
  getCrmLists202609IdmappingQuery: t.Object({
    legacyListId: t.Optional(t.String({ example: null })),
  }),
  postCrmLists202609IdmappingBody: t.Array(t.String({ example: null }), { example: null }),
  getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameParams: t.Object({
    listName: t.String({ example: null }),
    objectTypeId: t.String({ example: null }),
  }),
  getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQuery: t.Object({
    includeFilters: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsParams: t.Object({
    objectTypeId: t.String({ example: null }),
    recordId: t.String({ example: null }),
  }),
  getCrmLists202609ListIdParams: t.Object({ listId: t.String({ example: null }) }),
  getCrmLists202609ListIdQuery: t.Object({
    includeFilters: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  deleteCrmLists202609ListIdParams: t.Object({ listId: t.String({ example: null }) }),
  getCrmLists202609ListIdMembershipsParams: t.Object({ listId: t.String({ example: null }) }),
  getCrmLists202609ListIdMembershipsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 100,
      }),
    ),
  }),
  deleteCrmLists202609ListIdMembershipsParams: t.Object({ listId: t.String({ example: null }) }),
  putCrmLists202609ListIdMembershipsAddParams: t.Object({ listId: t.String({ example: null }) }),
  putCrmLists202609ListIdMembershipsAddBody: t.Array(t.String({ example: null }), {
    example: null,
  }),
  putCrmLists202609ListIdMembershipsAddAndRemoveParams: t.Object({
    listId: t.String({ example: null }),
  }),
  putCrmLists202609ListIdMembershipsAddFromSourceListIdParams: t.Object({
    listId: t.String({ example: null }),
    sourceListId: t.String({ example: null }),
  }),
  getCrmLists202609ListIdMembershipsJoinOrderParams: t.Object({
    listId: t.String({ example: null }),
  }),
  getCrmLists202609ListIdMembershipsJoinOrderQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 100,
      }),
    ),
  }),
  putCrmLists202609ListIdMembershipsRemoveParams: t.Object({ listId: t.String({ example: null }) }),
  putCrmLists202609ListIdMembershipsRemoveBody: t.Array(t.String({ example: null }), {
    example: null,
  }),
  putCrmLists202609ListIdRestoreParams: t.Object({ listId: t.String({ example: null }) }),
  getCrmLists202609ListIdScheduleConversionParams: t.Object({
    listId: t.String({ example: null }),
  }),
  putCrmLists202609ListIdScheduleConversionParams: t.Object({
    listId: t.String({ example: null }),
  }),
  deleteCrmLists202609ListIdScheduleConversionParams: t.Object({
    listId: t.String({ example: null }),
  }),
  getCrmLists202609ListIdSizeAndEditsHistoryBetweenParams: t.Object({
    listId: t.String({ example: null }),
  }),
  getCrmLists202609ListIdSizeAndEditsHistoryBetweenQuery: t.Object({
    endDate: t.Optional(t.Date({ example: null })),
    startDate: t.Optional(t.Date({ example: null })),
  }),
  putCrmLists202609ListIdUpdateListFiltersParams: t.Object({ listId: t.String({ example: null }) }),
  putCrmLists202609ListIdUpdateListFiltersQuery: t.Object({
    enrollObjectsInWorkflows: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  putCrmLists202609ListIdUpdateListNameParams: t.Object({ listId: t.String({ example: null }) }),
  putCrmLists202609ListIdUpdateListNameQuery: t.Object({
    includeFilters: t.Optional(t.Boolean({ example: null, default: false })),
    listName: t.Optional(t.String({ example: null })),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
