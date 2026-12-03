import { Hono } from 'hono'
import {
  getCrmObjects2026090162Handler,
  postCrmObjects2026090162Handler,
  postCrmObjects2026090162BatchArchiveHandler,
  postCrmObjects2026090162BatchCreateHandler,
  postCrmObjects2026090162BatchReadHandler,
  postCrmObjects2026090162BatchUpdateHandler,
  postCrmObjects2026090162BatchUpsertHandler,
  postCrmObjects2026090162SearchHandler,
  getCrmObjects2026090162ServiceIdHandler,
  deleteCrmObjects2026090162ServiceIdHandler,
  patchCrmObjects2026090162ServiceIdHandler,
  postCrmObjects202609ServicesGdprDeleteHandler,
  postCrmObjects202609ServicesMergeHandler,
  getCrmObjects202609ServicesServiceIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/0-162',
    getCrmObjects2026090162Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-162',
    postCrmObjects2026090162Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-162/batch/archive',
    postCrmObjects2026090162BatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-162/batch/create',
    postCrmObjects2026090162BatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-162/batch/read',
    postCrmObjects2026090162BatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-162/batch/update',
    postCrmObjects2026090162BatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-162/batch/upsert',
    postCrmObjects2026090162BatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-162/search',
    postCrmObjects2026090162SearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/0-162/:serviceId',
    getCrmObjects2026090162ServiceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/0-162/:serviceId',
    deleteCrmObjects2026090162ServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/0-162/:serviceId',
    patchCrmObjects2026090162ServiceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/services/gdpr-delete',
    postCrmObjects202609ServicesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/services/merge',
    postCrmObjects202609ServicesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/services/:serviceId/associations/:toObjectType',
    getCrmObjects202609ServicesServiceIdAssociationsToObjectTypeHandler(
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
