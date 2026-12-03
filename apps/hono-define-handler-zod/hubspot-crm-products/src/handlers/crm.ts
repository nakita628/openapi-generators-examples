import { Hono } from 'hono'
import {
  getCrmObjects202609ProductsHandler,
  postCrmObjects202609ProductsHandler,
  postCrmObjects202609ProductsBatchArchiveHandler,
  postCrmObjects202609ProductsBatchCreateHandler,
  postCrmObjects202609ProductsBatchReadHandler,
  postCrmObjects202609ProductsBatchUpdateHandler,
  postCrmObjects202609ProductsBatchUpsertHandler,
  postCrmObjects202609ProductsGdprDeleteHandler,
  postCrmObjects202609ProductsMergeHandler,
  postCrmObjects202609ProductsSearchHandler,
  getCrmObjects202609ProductsProductIdHandler,
  deleteCrmObjects202609ProductsProductIdHandler,
  patchCrmObjects202609ProductsProductIdHandler,
  getCrmObjects202609ProductsProductIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/products',
    getCrmObjects202609ProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products',
    postCrmObjects202609ProductsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/batch/archive',
    postCrmObjects202609ProductsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/batch/create',
    postCrmObjects202609ProductsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/batch/read',
    postCrmObjects202609ProductsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/batch/update',
    postCrmObjects202609ProductsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/batch/upsert',
    postCrmObjects202609ProductsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/gdpr-delete',
    postCrmObjects202609ProductsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/merge',
    postCrmObjects202609ProductsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/products/search',
    postCrmObjects202609ProductsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/products/:productId',
    getCrmObjects202609ProductsProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/products/:productId',
    deleteCrmObjects202609ProductsProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/products/:productId',
    patchCrmObjects202609ProductsProductIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/products/:productId/associations/:toObjectType',
    getCrmObjects202609ProductsProductIdAssociationsToObjectTypeHandler(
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
