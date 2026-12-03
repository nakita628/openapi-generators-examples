import { Hono } from 'hono'
import {
  getCrmObjects202609PartnerClientsHandler,
  postCrmObjects202609PartnerClientsHandler,
  postCrmObjects202609PartnerClientsBatchArchiveHandler,
  postCrmObjects202609PartnerClientsBatchCreateHandler,
  postCrmObjects202609PartnerClientsBatchReadHandler,
  postCrmObjects202609PartnerClientsBatchUpdateHandler,
  postCrmObjects202609PartnerClientsBatchUpsertHandler,
  postCrmObjects202609PartnerClientsGdprDeleteHandler,
  postCrmObjects202609PartnerClientsMergeHandler,
  postCrmObjects202609PartnerClientsSearchHandler,
  getCrmObjects202609PartnerClientsPartnerClientIdHandler,
  deleteCrmObjects202609PartnerClientsPartnerClientIdHandler,
  patchCrmObjects202609PartnerClientsPartnerClientIdHandler,
  getCrmObjects202609PartnerClientsPartnerClientIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/partner_clients',
    getCrmObjects202609PartnerClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients',
    postCrmObjects202609PartnerClientsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/batch/archive',
    postCrmObjects202609PartnerClientsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/batch/create',
    postCrmObjects202609PartnerClientsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/batch/read',
    postCrmObjects202609PartnerClientsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/batch/update',
    postCrmObjects202609PartnerClientsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/batch/upsert',
    postCrmObjects202609PartnerClientsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/gdpr-delete',
    postCrmObjects202609PartnerClientsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/merge',
    postCrmObjects202609PartnerClientsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/partner_clients/search',
    postCrmObjects202609PartnerClientsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/partner_clients/:partnerClientId',
    getCrmObjects202609PartnerClientsPartnerClientIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/partner_clients/:partnerClientId',
    deleteCrmObjects202609PartnerClientsPartnerClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/partner_clients/:partnerClientId',
    patchCrmObjects202609PartnerClientsPartnerClientIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/partner_clients/:partnerClientId/associations/:toObjectType',
    getCrmObjects202609PartnerClientsPartnerClientIdAssociationsToObjectTypeHandler(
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
