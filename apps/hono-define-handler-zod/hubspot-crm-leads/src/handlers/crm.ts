import { Hono } from 'hono'
import {
  getCrmObjects202609LeadsHandler,
  postCrmObjects202609LeadsHandler,
  postCrmObjects202609LeadsBatchArchiveHandler,
  postCrmObjects202609LeadsBatchCreateHandler,
  postCrmObjects202609LeadsBatchReadHandler,
  postCrmObjects202609LeadsBatchUpdateHandler,
  postCrmObjects202609LeadsBatchUpsertHandler,
  postCrmObjects202609LeadsGdprDeleteHandler,
  postCrmObjects202609LeadsMergeHandler,
  postCrmObjects202609LeadsSearchHandler,
  getCrmObjects202609LeadsLeadsIdHandler,
  deleteCrmObjects202609LeadsLeadsIdHandler,
  patchCrmObjects202609LeadsLeadsIdHandler,
  getCrmObjects202609LeadsLeadsIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/leads',
    getCrmObjects202609LeadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads',
    postCrmObjects202609LeadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/batch/archive',
    postCrmObjects202609LeadsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/batch/create',
    postCrmObjects202609LeadsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/batch/read',
    postCrmObjects202609LeadsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/batch/update',
    postCrmObjects202609LeadsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/batch/upsert',
    postCrmObjects202609LeadsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/gdpr-delete',
    postCrmObjects202609LeadsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/merge',
    postCrmObjects202609LeadsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/leads/search',
    postCrmObjects202609LeadsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/leads/:leadsId',
    getCrmObjects202609LeadsLeadsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/leads/:leadsId',
    deleteCrmObjects202609LeadsLeadsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/leads/:leadsId',
    patchCrmObjects202609LeadsLeadsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/leads/:leadsId/associations/:toObjectType',
    getCrmObjects202609LeadsLeadsIdAssociationsToObjectTypeHandler(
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
