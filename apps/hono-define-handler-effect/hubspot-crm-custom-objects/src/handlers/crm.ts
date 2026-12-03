import { Hono } from 'hono'
import {
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  getCrmObjects202609ObjectTypeHandler,
  postCrmObjects202609ObjectTypeHandler,
  postCrmObjects202609ObjectTypeBatchArchiveHandler,
  postCrmObjects202609ObjectTypeBatchCreateHandler,
  postCrmObjects202609ObjectTypeBatchReadHandler,
  postCrmObjects202609ObjectTypeBatchUpdateHandler,
  postCrmObjects202609ObjectTypeBatchUpsertHandler,
  postCrmObjects202609ObjectTypeMergeHandler,
  postCrmObjects202609ObjectTypeSearchHandler,
  getCrmObjects202609ObjectTypeObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdHandler,
  patchCrmObjects202609ObjectTypeObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/:objectType',
    getCrmObjects202609ObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType',
    postCrmObjects202609ObjectTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/archive',
    postCrmObjects202609ObjectTypeBatchArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/create',
    postCrmObjects202609ObjectTypeBatchCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
    postCrmObjects202609ObjectTypeBatchReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/update',
    postCrmObjects202609ObjectTypeBatchUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/upsert',
    postCrmObjects202609ObjectTypeBatchUpsertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/merge',
    postCrmObjects202609ObjectTypeMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/search',
    postCrmObjects202609ObjectTypeSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    getCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId',
    deleteCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/:objectType/:objectId',
    patchCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
