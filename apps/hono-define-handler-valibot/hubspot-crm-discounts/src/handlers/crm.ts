import { Hono } from 'hono'
import {
  getCrmObjects202609DiscountsHandler,
  postCrmObjects202609DiscountsHandler,
  postCrmObjects202609DiscountsBatchArchiveHandler,
  postCrmObjects202609DiscountsBatchCreateHandler,
  postCrmObjects202609DiscountsBatchReadHandler,
  postCrmObjects202609DiscountsBatchUpdateHandler,
  postCrmObjects202609DiscountsBatchUpsertHandler,
  postCrmObjects202609DiscountsGdprDeleteHandler,
  postCrmObjects202609DiscountsMergeHandler,
  postCrmObjects202609DiscountsSearchHandler,
  getCrmObjects202609DiscountsDiscountIdHandler,
  deleteCrmObjects202609DiscountsDiscountIdHandler,
  patchCrmObjects202609DiscountsDiscountIdHandler,
  getCrmObjects202609DiscountsDiscountIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/discounts',
    getCrmObjects202609DiscountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts',
    postCrmObjects202609DiscountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/batch/archive',
    postCrmObjects202609DiscountsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/batch/create',
    postCrmObjects202609DiscountsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/batch/read',
    postCrmObjects202609DiscountsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/batch/update',
    postCrmObjects202609DiscountsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/batch/upsert',
    postCrmObjects202609DiscountsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/gdpr-delete',
    postCrmObjects202609DiscountsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/merge',
    postCrmObjects202609DiscountsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/discounts/search',
    postCrmObjects202609DiscountsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/discounts/:discountId',
    getCrmObjects202609DiscountsDiscountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/discounts/:discountId',
    deleteCrmObjects202609DiscountsDiscountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/discounts/:discountId',
    patchCrmObjects202609DiscountsDiscountIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/discounts/:discountId/associations/:toObjectType',
    getCrmObjects202609DiscountsDiscountIdAssociationsToObjectTypeHandler(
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
