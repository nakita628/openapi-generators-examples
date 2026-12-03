import { Hono } from 'hono'
import {
  getCrmObjects2026090420Handler,
  postCrmObjects2026090420Handler,
  postCrmObjects2026090420BatchArchiveHandler,
  postCrmObjects2026090420BatchCreateHandler,
  postCrmObjects2026090420BatchReadHandler,
  postCrmObjects2026090420BatchUpdateHandler,
  postCrmObjects2026090420BatchUpsertHandler,
  postCrmObjects2026090420SearchHandler,
  getCrmObjects2026090420ListingIdHandler,
  deleteCrmObjects2026090420ListingIdHandler,
  patchCrmObjects2026090420ListingIdHandler,
  postCrmObjects202609ListingsGdprDeleteHandler,
  postCrmObjects202609ListingsMergeHandler,
  getCrmObjects202609ListingsListingIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/0-420',
    getCrmObjects2026090420Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-420',
    postCrmObjects2026090420Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-420/batch/archive',
    postCrmObjects2026090420BatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-420/batch/create',
    postCrmObjects2026090420BatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-420/batch/read',
    postCrmObjects2026090420BatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-420/batch/update',
    postCrmObjects2026090420BatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-420/batch/upsert',
    postCrmObjects2026090420BatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-420/search',
    postCrmObjects2026090420SearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/0-420/:listingId',
    getCrmObjects2026090420ListingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/0-420/:listingId',
    deleteCrmObjects2026090420ListingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/0-420/:listingId',
    patchCrmObjects2026090420ListingIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/listings/gdpr-delete',
    postCrmObjects202609ListingsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/listings/merge',
    postCrmObjects202609ListingsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/listings/:listingId/associations/:toObjectType',
    getCrmObjects202609ListingsListingIdAssociationsToObjectTypeHandler(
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
