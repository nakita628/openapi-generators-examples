import { Hono } from 'hono'
import {
  getCrmObjects202609PartnerServicesHandler,
  postCrmObjects202609PartnerServicesHandler,
  postCrmObjects202609PartnerServicesBatchArchiveHandler,
  postCrmObjects202609PartnerServicesBatchCreateHandler,
  postCrmObjects202609PartnerServicesBatchReadHandler,
  postCrmObjects202609PartnerServicesBatchUpdateHandler,
  postCrmObjects202609PartnerServicesBatchUpsertHandler,
  postCrmObjects202609PartnerServicesGdprDeleteHandler,
  postCrmObjects202609PartnerServicesMergeHandler,
  postCrmObjects202609PartnerServicesSearchHandler,
  getCrmObjects202609PartnerServicesPartnerServiceIdHandler,
  deleteCrmObjects202609PartnerServicesPartnerServiceIdHandler,
  patchCrmObjects202609PartnerServicesPartnerServiceIdHandler,
  getCrmObjects202609PartnerServicesPartnerServiceIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/partner_services',
    getCrmObjects202609PartnerServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services',
    postCrmObjects202609PartnerServicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/batch/archive',
    postCrmObjects202609PartnerServicesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/batch/create',
    postCrmObjects202609PartnerServicesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/batch/read',
    postCrmObjects202609PartnerServicesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/batch/update',
    postCrmObjects202609PartnerServicesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/batch/upsert',
    postCrmObjects202609PartnerServicesBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/gdpr-delete',
    postCrmObjects202609PartnerServicesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/merge',
    postCrmObjects202609PartnerServicesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_services/search',
    postCrmObjects202609PartnerServicesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/partner_services/:partnerServiceId',
    getCrmObjects202609PartnerServicesPartnerServiceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/partner_services/:partnerServiceId',
    deleteCrmObjects202609PartnerServicesPartnerServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/partner_services/:partnerServiceId',
    patchCrmObjects202609PartnerServicesPartnerServiceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/partner_services/:partnerServiceId/associations/:toObjectType',
    getCrmObjects202609PartnerServicesPartnerServiceIdAssociationsToObjectTypeHandler(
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
