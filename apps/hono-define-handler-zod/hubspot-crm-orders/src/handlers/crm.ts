import { Hono } from 'hono'
import {
  getCrmObjects202609OrdersHandler,
  postCrmObjects202609OrdersHandler,
  postCrmObjects202609OrdersBatchArchiveHandler,
  postCrmObjects202609OrdersBatchCreateHandler,
  postCrmObjects202609OrdersBatchReadHandler,
  postCrmObjects202609OrdersBatchUpdateHandler,
  postCrmObjects202609OrdersBatchUpsertHandler,
  postCrmObjects202609OrdersGdprDeleteHandler,
  postCrmObjects202609OrdersMergeHandler,
  postCrmObjects202609OrdersSearchHandler,
  getCrmObjects202609OrdersOrderIdHandler,
  deleteCrmObjects202609OrdersOrderIdHandler,
  patchCrmObjects202609OrdersOrderIdHandler,
  getCrmObjects202609OrdersOrderIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/orders',
    getCrmObjects202609OrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders',
    postCrmObjects202609OrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/batch/archive',
    postCrmObjects202609OrdersBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/batch/create',
    postCrmObjects202609OrdersBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/batch/read',
    postCrmObjects202609OrdersBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/batch/update',
    postCrmObjects202609OrdersBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/batch/upsert',
    postCrmObjects202609OrdersBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/gdpr-delete',
    postCrmObjects202609OrdersGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/merge',
    postCrmObjects202609OrdersMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/orders/search',
    postCrmObjects202609OrdersSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/orders/:orderId',
    getCrmObjects202609OrdersOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/orders/:orderId',
    deleteCrmObjects202609OrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/orders/:orderId',
    patchCrmObjects202609OrdersOrderIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/orders/:orderId/associations/:toObjectType',
    getCrmObjects202609OrdersOrderIdAssociationsToObjectTypeHandler(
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
