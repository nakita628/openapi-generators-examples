import { Hono } from 'hono'
import {
  getCrmObjects202609TaxesHandler,
  postCrmObjects202609TaxesHandler,
  postCrmObjects202609TaxesBatchArchiveHandler,
  postCrmObjects202609TaxesBatchCreateHandler,
  postCrmObjects202609TaxesBatchReadHandler,
  postCrmObjects202609TaxesBatchUpdateHandler,
  postCrmObjects202609TaxesBatchUpsertHandler,
  postCrmObjects202609TaxesGdprDeleteHandler,
  postCrmObjects202609TaxesMergeHandler,
  postCrmObjects202609TaxesSearchHandler,
  getCrmObjects202609TaxesTaxIdHandler,
  deleteCrmObjects202609TaxesTaxIdHandler,
  patchCrmObjects202609TaxesTaxIdHandler,
  getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/taxes',
    getCrmObjects202609TaxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes',
    postCrmObjects202609TaxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/batch/archive',
    postCrmObjects202609TaxesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/batch/create',
    postCrmObjects202609TaxesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/batch/read',
    postCrmObjects202609TaxesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/batch/update',
    postCrmObjects202609TaxesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/batch/upsert',
    postCrmObjects202609TaxesBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/gdpr-delete',
    postCrmObjects202609TaxesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/merge',
    postCrmObjects202609TaxesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/taxes/search',
    postCrmObjects202609TaxesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/taxes/:taxId',
    getCrmObjects202609TaxesTaxIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/taxes/:taxId',
    deleteCrmObjects202609TaxesTaxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/taxes/:taxId',
    patchCrmObjects202609TaxesTaxIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/taxes/:taxId/associations/:toObjectType',
    getCrmObjects202609TaxesTaxIdAssociationsToObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
