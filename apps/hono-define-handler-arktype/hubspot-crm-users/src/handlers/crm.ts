import { Hono } from 'hono'
import {
  getCrmObjects202609UsersHandler,
  postCrmObjects202609UsersHandler,
  postCrmObjects202609UsersBatchArchiveHandler,
  postCrmObjects202609UsersBatchCreateHandler,
  postCrmObjects202609UsersBatchReadHandler,
  postCrmObjects202609UsersBatchUpdateHandler,
  postCrmObjects202609UsersBatchUpsertHandler,
  postCrmObjects202609UsersGdprDeleteHandler,
  postCrmObjects202609UsersMergeHandler,
  postCrmObjects202609UsersSearchHandler,
  getCrmObjects202609UsersUserIdHandler,
  deleteCrmObjects202609UsersUserIdHandler,
  patchCrmObjects202609UsersUserIdHandler,
  getCrmObjects202609UsersUserIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/users',
    getCrmObjects202609UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users',
    postCrmObjects202609UsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/batch/archive',
    postCrmObjects202609UsersBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/batch/create',
    postCrmObjects202609UsersBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/batch/read',
    postCrmObjects202609UsersBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/batch/update',
    postCrmObjects202609UsersBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/batch/upsert',
    postCrmObjects202609UsersBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/gdpr-delete',
    postCrmObjects202609UsersGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/merge',
    postCrmObjects202609UsersMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/users/search',
    postCrmObjects202609UsersSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/users/:userId',
    getCrmObjects202609UsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/users/:userId',
    deleteCrmObjects202609UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/users/:userId',
    patchCrmObjects202609UsersUserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/users/:userId/associations/:toObjectType',
    getCrmObjects202609UsersUserIdAssociationsToObjectTypeHandler(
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
