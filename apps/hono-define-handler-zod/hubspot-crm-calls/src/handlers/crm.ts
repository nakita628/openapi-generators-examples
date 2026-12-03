import { Hono } from 'hono'
import {
  getCrmObjects202609CallsHandler,
  postCrmObjects202609CallsHandler,
  postCrmObjects202609CallsBatchArchiveHandler,
  postCrmObjects202609CallsBatchCreateHandler,
  postCrmObjects202609CallsBatchReadHandler,
  postCrmObjects202609CallsBatchUpdateHandler,
  postCrmObjects202609CallsBatchUpsertHandler,
  postCrmObjects202609CallsGdprDeleteHandler,
  postCrmObjects202609CallsMergeHandler,
  postCrmObjects202609CallsSearchHandler,
  getCrmObjects202609CallsCallIdHandler,
  deleteCrmObjects202609CallsCallIdHandler,
  patchCrmObjects202609CallsCallIdHandler,
  getCrmObjects202609CallsCallIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/calls',
    getCrmObjects202609CallsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls',
    postCrmObjects202609CallsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/batch/archive',
    postCrmObjects202609CallsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/batch/create',
    postCrmObjects202609CallsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/batch/read',
    postCrmObjects202609CallsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/batch/update',
    postCrmObjects202609CallsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/batch/upsert',
    postCrmObjects202609CallsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/gdpr-delete',
    postCrmObjects202609CallsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/merge',
    postCrmObjects202609CallsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/calls/search',
    postCrmObjects202609CallsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/calls/:callId',
    getCrmObjects202609CallsCallIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/calls/:callId',
    deleteCrmObjects202609CallsCallIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/calls/:callId',
    patchCrmObjects202609CallsCallIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/calls/:callId/associations/:toObjectType',
    getCrmObjects202609CallsCallIdAssociationsToObjectTypeHandler(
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
