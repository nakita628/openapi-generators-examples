import { Hono } from 'hono'
import {
  getCrmObjects202609MeetingsHandler,
  postCrmObjects202609MeetingsHandler,
  postCrmObjects202609MeetingsBatchArchiveHandler,
  postCrmObjects202609MeetingsBatchCreateHandler,
  postCrmObjects202609MeetingsBatchReadHandler,
  postCrmObjects202609MeetingsBatchUpdateHandler,
  postCrmObjects202609MeetingsBatchUpsertHandler,
  postCrmObjects202609MeetingsGdprDeleteHandler,
  postCrmObjects202609MeetingsMergeHandler,
  postCrmObjects202609MeetingsSearchHandler,
  getCrmObjects202609MeetingsMeetingIdHandler,
  deleteCrmObjects202609MeetingsMeetingIdHandler,
  patchCrmObjects202609MeetingsMeetingIdHandler,
  getCrmObjects202609MeetingsMeetingIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/meetings',
    getCrmObjects202609MeetingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings',
    postCrmObjects202609MeetingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/batch/archive',
    postCrmObjects202609MeetingsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/batch/create',
    postCrmObjects202609MeetingsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/batch/read',
    postCrmObjects202609MeetingsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/batch/update',
    postCrmObjects202609MeetingsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/batch/upsert',
    postCrmObjects202609MeetingsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/gdpr-delete',
    postCrmObjects202609MeetingsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/merge',
    postCrmObjects202609MeetingsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/meetings/search',
    postCrmObjects202609MeetingsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/meetings/:meetingId',
    getCrmObjects202609MeetingsMeetingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/meetings/:meetingId',
    deleteCrmObjects202609MeetingsMeetingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/meetings/:meetingId',
    patchCrmObjects202609MeetingsMeetingIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/meetings/:meetingId/associations/:toObjectType',
    getCrmObjects202609MeetingsMeetingIdAssociationsToObjectTypeHandler(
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
