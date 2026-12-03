import { Hono } from 'hono'
import {
  getCrmObjects202609EmailsHandler,
  postCrmObjects202609EmailsHandler,
  postCrmObjects202609EmailsBatchArchiveHandler,
  postCrmObjects202609EmailsBatchCreateHandler,
  postCrmObjects202609EmailsBatchReadHandler,
  postCrmObjects202609EmailsBatchUpdateHandler,
  postCrmObjects202609EmailsBatchUpsertHandler,
  postCrmObjects202609EmailsGdprDeleteHandler,
  postCrmObjects202609EmailsMergeHandler,
  postCrmObjects202609EmailsSearchHandler,
  getCrmObjects202609EmailsEmailIdHandler,
  deleteCrmObjects202609EmailsEmailIdHandler,
  patchCrmObjects202609EmailsEmailIdHandler,
  getCrmObjects202609EmailsEmailIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/emails',
    getCrmObjects202609EmailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails',
    postCrmObjects202609EmailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/batch/archive',
    postCrmObjects202609EmailsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/batch/create',
    postCrmObjects202609EmailsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/batch/read',
    postCrmObjects202609EmailsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/batch/update',
    postCrmObjects202609EmailsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/batch/upsert',
    postCrmObjects202609EmailsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/gdpr-delete',
    postCrmObjects202609EmailsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/merge',
    postCrmObjects202609EmailsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/emails/search',
    postCrmObjects202609EmailsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/emails/:emailId',
    getCrmObjects202609EmailsEmailIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/emails/:emailId',
    deleteCrmObjects202609EmailsEmailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/emails/:emailId',
    patchCrmObjects202609EmailsEmailIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/emails/:emailId/associations/:toObjectType',
    getCrmObjects202609EmailsEmailIdAssociationsToObjectTypeHandler(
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
