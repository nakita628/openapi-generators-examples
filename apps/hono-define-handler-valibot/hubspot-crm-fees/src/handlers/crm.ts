import { Hono } from 'hono'
import {
  getCrmObjects202609FeesHandler,
  postCrmObjects202609FeesHandler,
  postCrmObjects202609FeesBatchArchiveHandler,
  postCrmObjects202609FeesBatchCreateHandler,
  postCrmObjects202609FeesBatchReadHandler,
  postCrmObjects202609FeesBatchUpdateHandler,
  postCrmObjects202609FeesBatchUpsertHandler,
  postCrmObjects202609FeesGdprDeleteHandler,
  postCrmObjects202609FeesMergeHandler,
  postCrmObjects202609FeesSearchHandler,
  getCrmObjects202609FeesFeeIdHandler,
  deleteCrmObjects202609FeesFeeIdHandler,
  patchCrmObjects202609FeesFeeIdHandler,
  getCrmObjects202609FeesFeeIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/fees',
    getCrmObjects202609FeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees',
    postCrmObjects202609FeesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/batch/archive',
    postCrmObjects202609FeesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/batch/create',
    postCrmObjects202609FeesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/batch/read',
    postCrmObjects202609FeesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/batch/update',
    postCrmObjects202609FeesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/batch/upsert',
    postCrmObjects202609FeesBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/gdpr-delete',
    postCrmObjects202609FeesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/merge',
    postCrmObjects202609FeesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/fees/search',
    postCrmObjects202609FeesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/fees/:feeId',
    getCrmObjects202609FeesFeeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/fees/:feeId',
    deleteCrmObjects202609FeesFeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/fees/:feeId',
    patchCrmObjects202609FeesFeeIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/fees/:feeId/associations/:toObjectType',
    getCrmObjects202609FeesFeeIdAssociationsToObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
