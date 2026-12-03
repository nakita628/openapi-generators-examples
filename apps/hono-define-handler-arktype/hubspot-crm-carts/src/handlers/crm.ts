import { Hono } from 'hono'
import {
  getCrmObjects202609CartsHandler,
  postCrmObjects202609CartsHandler,
  postCrmObjects202609CartsBatchArchiveHandler,
  postCrmObjects202609CartsBatchCreateHandler,
  postCrmObjects202609CartsBatchReadHandler,
  postCrmObjects202609CartsBatchUpdateHandler,
  postCrmObjects202609CartsBatchUpsertHandler,
  postCrmObjects202609CartsGdprDeleteHandler,
  postCrmObjects202609CartsMergeHandler,
  postCrmObjects202609CartsSearchHandler,
  getCrmObjects202609CartsCartIdHandler,
  deleteCrmObjects202609CartsCartIdHandler,
  patchCrmObjects202609CartsCartIdHandler,
  getCrmObjects202609CartsCartIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/carts',
    getCrmObjects202609CartsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts',
    postCrmObjects202609CartsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/batch/archive',
    postCrmObjects202609CartsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/batch/create',
    postCrmObjects202609CartsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/batch/read',
    postCrmObjects202609CartsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/batch/update',
    postCrmObjects202609CartsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/batch/upsert',
    postCrmObjects202609CartsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/gdpr-delete',
    postCrmObjects202609CartsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/merge',
    postCrmObjects202609CartsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/carts/search',
    postCrmObjects202609CartsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/carts/:cartId',
    getCrmObjects202609CartsCartIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/carts/:cartId',
    deleteCrmObjects202609CartsCartIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/carts/:cartId',
    patchCrmObjects202609CartsCartIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/carts/:cartId/associations/:toObjectType',
    getCrmObjects202609CartsCartIdAssociationsToObjectTypeHandler(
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
