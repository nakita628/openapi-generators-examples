import { Hono } from 'hono'
import {
  getCrmObjects202609NotesHandler,
  postCrmObjects202609NotesHandler,
  postCrmObjects202609NotesBatchArchiveHandler,
  postCrmObjects202609NotesBatchCreateHandler,
  postCrmObjects202609NotesBatchReadHandler,
  postCrmObjects202609NotesBatchUpdateHandler,
  postCrmObjects202609NotesBatchUpsertHandler,
  postCrmObjects202609NotesGdprDeleteHandler,
  postCrmObjects202609NotesMergeHandler,
  postCrmObjects202609NotesSearchHandler,
  getCrmObjects202609NotesNoteIdHandler,
  deleteCrmObjects202609NotesNoteIdHandler,
  patchCrmObjects202609NotesNoteIdHandler,
  getCrmObjects202609NotesNoteIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/notes',
    getCrmObjects202609NotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes',
    postCrmObjects202609NotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/batch/archive',
    postCrmObjects202609NotesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/batch/create',
    postCrmObjects202609NotesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/batch/read',
    postCrmObjects202609NotesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/batch/update',
    postCrmObjects202609NotesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/batch/upsert',
    postCrmObjects202609NotesBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/gdpr-delete',
    postCrmObjects202609NotesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/merge',
    postCrmObjects202609NotesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/notes/search',
    postCrmObjects202609NotesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/notes/:noteId',
    getCrmObjects202609NotesNoteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/notes/:noteId',
    deleteCrmObjects202609NotesNoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/notes/:noteId',
    patchCrmObjects202609NotesNoteIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/notes/:noteId/associations/:toObjectType',
    getCrmObjects202609NotesNoteIdAssociationsToObjectTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
