import { Hono } from 'hono'
import {
  getCrmObjects202609CommunicationsHandler,
  postCrmObjects202609CommunicationsHandler,
  postCrmObjects202609CommunicationsBatchArchiveHandler,
  postCrmObjects202609CommunicationsBatchCreateHandler,
  postCrmObjects202609CommunicationsBatchReadHandler,
  postCrmObjects202609CommunicationsBatchUpdateHandler,
  postCrmObjects202609CommunicationsBatchUpsertHandler,
  postCrmObjects202609CommunicationsGdprDeleteHandler,
  postCrmObjects202609CommunicationsMergeHandler,
  postCrmObjects202609CommunicationsSearchHandler,
  getCrmObjects202609CommunicationsCommunicationIdHandler,
  deleteCrmObjects202609CommunicationsCommunicationIdHandler,
  patchCrmObjects202609CommunicationsCommunicationIdHandler,
  getCrmObjects202609CommunicationsCommunicationIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/communications',
    getCrmObjects202609CommunicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications',
    postCrmObjects202609CommunicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/batch/archive',
    postCrmObjects202609CommunicationsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/batch/create',
    postCrmObjects202609CommunicationsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/batch/read',
    postCrmObjects202609CommunicationsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/batch/update',
    postCrmObjects202609CommunicationsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/batch/upsert',
    postCrmObjects202609CommunicationsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/gdpr-delete',
    postCrmObjects202609CommunicationsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/merge',
    postCrmObjects202609CommunicationsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/communications/search',
    postCrmObjects202609CommunicationsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/communications/:communicationId',
    getCrmObjects202609CommunicationsCommunicationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/communications/:communicationId',
    deleteCrmObjects202609CommunicationsCommunicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/communications/:communicationId',
    patchCrmObjects202609CommunicationsCommunicationIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/communications/:communicationId/associations/:toObjectType',
    getCrmObjects202609CommunicationsCommunicationIdAssociationsToObjectTypeHandler(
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
