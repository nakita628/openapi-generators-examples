import { Hono } from 'hono'
import {
  getCrmObjects202609ContactsHandler,
  postCrmObjects202609ContactsHandler,
  postCrmObjects202609ContactsBatchArchiveHandler,
  postCrmObjects202609ContactsBatchCreateHandler,
  postCrmObjects202609ContactsBatchReadHandler,
  postCrmObjects202609ContactsBatchUpdateHandler,
  postCrmObjects202609ContactsBatchUpsertHandler,
  postCrmObjects202609ContactsGdprDeleteHandler,
  postCrmObjects202609ContactsMergeHandler,
  postCrmObjects202609ContactsSearchHandler,
  getCrmObjects202609ContactsContactIdHandler,
  deleteCrmObjects202609ContactsContactIdHandler,
  patchCrmObjects202609ContactsContactIdHandler,
  getCrmObjects202609ContactsContactIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/contacts',
    getCrmObjects202609ContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts',
    postCrmObjects202609ContactsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/batch/archive',
    postCrmObjects202609ContactsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/batch/create',
    postCrmObjects202609ContactsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/batch/read',
    postCrmObjects202609ContactsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/batch/update',
    postCrmObjects202609ContactsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/batch/upsert',
    postCrmObjects202609ContactsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/gdpr-delete',
    postCrmObjects202609ContactsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/merge',
    postCrmObjects202609ContactsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contacts/search',
    postCrmObjects202609ContactsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/contacts/:contactId',
    getCrmObjects202609ContactsContactIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/contacts/:contactId',
    deleteCrmObjects202609ContactsContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/contacts/:contactId',
    patchCrmObjects202609ContactsContactIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/contacts/:contactId/associations/:toObjectType',
    getCrmObjects202609ContactsContactIdAssociationsToObjectTypeHandler(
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
