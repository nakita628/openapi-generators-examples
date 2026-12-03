import { Hono } from 'hono'
import {
  getCrmObjects202609LineItemsHandler,
  postCrmObjects202609LineItemsHandler,
  postCrmObjects202609LineItemsBatchArchiveHandler,
  postCrmObjects202609LineItemsBatchCreateHandler,
  postCrmObjects202609LineItemsBatchReadHandler,
  postCrmObjects202609LineItemsBatchUpdateHandler,
  postCrmObjects202609LineItemsBatchUpsertHandler,
  postCrmObjects202609LineItemsGdprDeleteHandler,
  postCrmObjects202609LineItemsMergeHandler,
  postCrmObjects202609LineItemsSearchHandler,
  getCrmObjects202609LineItemsLineItemIdHandler,
  deleteCrmObjects202609LineItemsLineItemIdHandler,
  patchCrmObjects202609LineItemsLineItemIdHandler,
  getCrmObjects202609LineItemsLineItemIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/line_items',
    getCrmObjects202609LineItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items',
    postCrmObjects202609LineItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/batch/archive',
    postCrmObjects202609LineItemsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/batch/create',
    postCrmObjects202609LineItemsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/batch/read',
    postCrmObjects202609LineItemsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/batch/update',
    postCrmObjects202609LineItemsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/batch/upsert',
    postCrmObjects202609LineItemsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/gdpr-delete',
    postCrmObjects202609LineItemsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/merge',
    postCrmObjects202609LineItemsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/line_items/search',
    postCrmObjects202609LineItemsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/line_items/:lineItemId',
    getCrmObjects202609LineItemsLineItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/line_items/:lineItemId',
    deleteCrmObjects202609LineItemsLineItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/line_items/:lineItemId',
    patchCrmObjects202609LineItemsLineItemIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/line_items/:lineItemId/associations/:toObjectType',
    getCrmObjects202609LineItemsLineItemIdAssociationsToObjectTypeHandler(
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
