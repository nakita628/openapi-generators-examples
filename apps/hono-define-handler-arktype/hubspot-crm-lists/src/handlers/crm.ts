import { Hono } from 'hono'
import {
  getCrmLists202609Handler,
  postCrmLists202609Handler,
  getCrmLists202609FoldersHandler,
  postCrmLists202609FoldersHandler,
  putCrmLists202609FoldersMoveListHandler,
  deleteCrmLists202609FoldersFolderIdHandler,
  putCrmLists202609FoldersFolderIdMoveNewParentFolderIdHandler,
  putCrmLists202609FoldersFolderIdRenameHandler,
  getCrmLists202609IdmappingHandler,
  postCrmLists202609IdmappingHandler,
  getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameHandler,
  postCrmLists202609RecordsMembershipsBatchReadHandler,
  getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsHandler,
  postCrmLists202609SearchHandler,
  getCrmLists202609ListIdHandler,
  deleteCrmLists202609ListIdHandler,
  getCrmLists202609ListIdMembershipsHandler,
  deleteCrmLists202609ListIdMembershipsHandler,
  putCrmLists202609ListIdMembershipsAddHandler,
  putCrmLists202609ListIdMembershipsAddAndRemoveHandler,
  putCrmLists202609ListIdMembershipsAddFromSourceListIdHandler,
  getCrmLists202609ListIdMembershipsJoinOrderHandler,
  putCrmLists202609ListIdMembershipsRemoveHandler,
  putCrmLists202609ListIdRestoreHandler,
  getCrmLists202609ListIdScheduleConversionHandler,
  putCrmLists202609ListIdScheduleConversionHandler,
  deleteCrmLists202609ListIdScheduleConversionHandler,
  getCrmLists202609ListIdSizeAndEditsHistoryBetweenHandler,
  putCrmLists202609ListIdUpdateListFiltersHandler,
  putCrmLists202609ListIdUpdateListNameHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/lists/2026-09',
    getCrmLists202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/lists/2026-09',
    postCrmLists202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/folders',
    getCrmLists202609FoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/lists/2026-09/folders',
    postCrmLists202609FoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/folders/move-list',
    putCrmLists202609FoldersMoveListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/lists/2026-09/folders/:folderId',
    deleteCrmLists202609FoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/move/:newParentFolderId',
    putCrmLists202609FoldersFolderIdMoveNewParentFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/rename',
    putCrmLists202609FoldersFolderIdRenameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/idmapping',
    getCrmLists202609IdmappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/lists/2026-09/idmapping',
    postCrmLists202609IdmappingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/object-type-id/:objectTypeId/name/:listName',
    getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/lists/2026-09/records/memberships/batch/read',
    postCrmLists202609RecordsMembershipsBatchReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/records/:objectTypeId/:recordId/memberships',
    getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/lists/2026-09/search',
    postCrmLists202609SearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/:listId',
    getCrmLists202609ListIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/lists/2026-09/:listId',
    deleteCrmLists202609ListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships',
    getCrmLists202609ListIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/lists/2026-09/:listId/memberships',
    deleteCrmLists202609ListIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add',
    putCrmLists202609ListIdMembershipsAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-and-remove',
    putCrmLists202609ListIdMembershipsAddAndRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-from/:sourceListId',
    putCrmLists202609ListIdMembershipsAddFromSourceListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships/join-order',
    getCrmLists202609ListIdMembershipsJoinOrderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/remove',
    putCrmLists202609ListIdMembershipsRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/restore',
    putCrmLists202609ListIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    getCrmLists202609ListIdScheduleConversionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    putCrmLists202609ListIdScheduleConversionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    deleteCrmLists202609ListIdScheduleConversionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/lists/2026-09/:listId/size-and-edits-history/between',
    getCrmLists202609ListIdSizeAndEditsHistoryBetweenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-filters',
    putCrmLists202609ListIdUpdateListFiltersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-name',
    putCrmLists202609ListIdUpdateListNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
