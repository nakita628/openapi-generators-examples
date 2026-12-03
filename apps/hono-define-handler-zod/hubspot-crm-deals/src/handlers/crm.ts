import { Hono } from 'hono'
import {
  getCrmObjects20260903Handler,
  postCrmObjects20260903Handler,
  postCrmObjects20260903BatchArchiveHandler,
  postCrmObjects20260903BatchCreateHandler,
  postCrmObjects20260903BatchReadHandler,
  postCrmObjects20260903BatchUpdateHandler,
  postCrmObjects20260903BatchUpsertHandler,
  postCrmObjects20260903GdprDeleteHandler,
  postCrmObjects20260903MergeHandler,
  postCrmObjects20260903SearchHandler,
  getCrmObjects20260903DealIdHandler,
  deleteCrmObjects20260903DealIdHandler,
  patchCrmObjects20260903DealIdHandler,
  getCrmObjects20260903DealIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/0-3',
    getCrmObjects20260903Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3',
    postCrmObjects20260903Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/batch/archive',
    postCrmObjects20260903BatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/batch/create',
    postCrmObjects20260903BatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/batch/read',
    postCrmObjects20260903BatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/batch/update',
    postCrmObjects20260903BatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/batch/upsert',
    postCrmObjects20260903BatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/gdpr-delete',
    postCrmObjects20260903GdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/merge',
    postCrmObjects20260903MergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-3/search',
    postCrmObjects20260903SearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/0-3/:dealId',
    getCrmObjects20260903DealIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/0-3/:dealId',
    deleteCrmObjects20260903DealIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/0-3/:dealId',
    patchCrmObjects20260903DealIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/0-3/:dealId/associations/:toObjectType',
    getCrmObjects20260903DealIdAssociationsToObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
