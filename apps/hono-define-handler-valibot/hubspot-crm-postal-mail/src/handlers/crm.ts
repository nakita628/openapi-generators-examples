import { Hono } from 'hono'
import {
  getCrmObjects202609PostalMailHandler,
  postCrmObjects202609PostalMailHandler,
  postCrmObjects202609PostalMailBatchArchiveHandler,
  postCrmObjects202609PostalMailBatchCreateHandler,
  postCrmObjects202609PostalMailBatchReadHandler,
  postCrmObjects202609PostalMailBatchUpdateHandler,
  postCrmObjects202609PostalMailBatchUpsertHandler,
  postCrmObjects202609PostalMailGdprDeleteHandler,
  postCrmObjects202609PostalMailMergeHandler,
  postCrmObjects202609PostalMailSearchHandler,
  getCrmObjects202609PostalMailPostalMailIdHandler,
  deleteCrmObjects202609PostalMailPostalMailIdHandler,
  patchCrmObjects202609PostalMailPostalMailIdHandler,
  getCrmObjects202609PostalMailPostalMailIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/postal_mail',
    getCrmObjects202609PostalMailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail',
    postCrmObjects202609PostalMailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/batch/archive',
    postCrmObjects202609PostalMailBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/batch/create',
    postCrmObjects202609PostalMailBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/batch/read',
    postCrmObjects202609PostalMailBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/batch/update',
    postCrmObjects202609PostalMailBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/batch/upsert',
    postCrmObjects202609PostalMailBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/gdpr-delete',
    postCrmObjects202609PostalMailGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/merge',
    postCrmObjects202609PostalMailMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/postal_mail/search',
    postCrmObjects202609PostalMailSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/postal_mail/:postalMailId',
    getCrmObjects202609PostalMailPostalMailIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/postal_mail/:postalMailId',
    deleteCrmObjects202609PostalMailPostalMailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/postal_mail/:postalMailId',
    patchCrmObjects202609PostalMailPostalMailIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/postal_mail/:postalMailId/associations/:toObjectType',
    getCrmObjects202609PostalMailPostalMailIdAssociationsToObjectTypeHandler(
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
