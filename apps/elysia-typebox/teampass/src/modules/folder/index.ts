import { Elysia, t } from 'elysia'
import {
  CreatedResultSchema,
  FolderCreateBodySchema,
  FolderDeleteResultSchema,
  FolderNodeSchema,
  FolderUpdateBodySchema,
  FolderUpdateResultSchema,
  WritableFolderSchema,
} from '../../components/schemas'
import { FolderModel } from './model'

export const folder = new Elysia()
  .model({
    CreatedResult: CreatedResultSchema,
    FolderCreateBody: FolderCreateBodySchema,
    FolderDeleteResult: FolderDeleteResultSchema,
    FolderNode: FolderNodeSchema,
    FolderUpdateBody: FolderUpdateBodySchema,
    FolderUpdateResult: FolderUpdateResultSchema,
    WritableFolder: WritableFolderSchema,
  })
  .get('/folder/listFolders', ({ query }) => { throw new Error('Not implemented') }, {
    query: FolderModel.folderListFoldersQuery,
    response: {
      200: FolderModel.folderListFoldersResponse200,
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'List the folder tree accessible to the user',
      description:
        "Returns a hierarchical tree. Pagination ('offset'/'limit') applies to the root-level entries; X-Total-Count is the total number of root entries.",
      operationId: 'folderListFolders',
    },
  })
  .get('/folder/writableFolders', () => { throw new Error('Not implemented') }, {
    response: {
      200: FolderModel.folderWritableFoldersResponse200,
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'List accessible folders with item and folder-management capabilities',
      description:
        "Historical name — returns ALL accessible folders. access_type, is_readonly, can_create, can_edit and can_delete describe operations on items contained in the folder. The can_*_folder fields describe folder-management UI capabilities and never replace the authoritative checks performed by POST /folder/create, PUT /folder/update and DELETE /folder/delete. Rows are ordered by 'position' (MPTT pre-order), so parent_id + level + position rebuild the exact folder hierarchy, sibling order included.",
      operationId: 'folderWritableFolders',
    },
  })
  .post('/folder/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FolderCreateBody',
    response: {
      201: 'CreatedResult',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: { tags: [], summary: 'Create a new folder', operationId: 'folderCreate' },
  })
  .put('/folder/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FolderUpdateBody',
    response: {
      200: 'FolderUpdateResult',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Update an existing folder (partial update)',
      description:
        "PUT only. Every field except 'id' is optional; unspecified fields keep their current value. 'access_rights' is not updatable here (roles-management concern). Only administrators may change deletion_protected. Personal root folders cannot be renamed or moved, and cross-domain (personal ↔ shared) moves are rejected.",
      operationId: 'folderUpdate',
    },
  })
  .delete('/folder/delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: FolderModel.folderDeleteQuery,
    response: {
      200: 'FolderDeleteResult',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Soft-delete a folder and its descendants',
      description:
        'DELETE only. The folder and all its descendants go to the recycle bin (restorable from Utilities → Recycled bin); contained items are soft-deleted. Personal root folders and folder id 0 cannot be deleted. The operation returns 409 when the subtree contains a deletion-protected folder or, while LAPR is enabled, an active item linked to a managed account or endpoint credential.',
      operationId: 'folderDelete',
    },
  })
