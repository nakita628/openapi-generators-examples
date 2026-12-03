import { Hono } from 'hono'
import {
  getCrmObjects202609TasksHandler,
  postCrmObjects202609TasksHandler,
  postCrmObjects202609TasksBatchArchiveHandler,
  postCrmObjects202609TasksBatchCreateHandler,
  postCrmObjects202609TasksBatchReadHandler,
  postCrmObjects202609TasksBatchUpdateHandler,
  postCrmObjects202609TasksBatchUpsertHandler,
  postCrmObjects202609TasksGdprDeleteHandler,
  postCrmObjects202609TasksMergeHandler,
  postCrmObjects202609TasksSearchHandler,
  getCrmObjects202609TasksTaskIdHandler,
  deleteCrmObjects202609TasksTaskIdHandler,
  patchCrmObjects202609TasksTaskIdHandler,
  getCrmObjects202609TasksTaskIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/tasks',
    getCrmObjects202609TasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks',
    postCrmObjects202609TasksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/batch/archive',
    postCrmObjects202609TasksBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/batch/create',
    postCrmObjects202609TasksBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/batch/read',
    postCrmObjects202609TasksBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/batch/update',
    postCrmObjects202609TasksBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/batch/upsert',
    postCrmObjects202609TasksBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/gdpr-delete',
    postCrmObjects202609TasksGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/merge',
    postCrmObjects202609TasksMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/tasks/search',
    postCrmObjects202609TasksSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/tasks/:taskId',
    getCrmObjects202609TasksTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/tasks/:taskId',
    deleteCrmObjects202609TasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/tasks/:taskId',
    patchCrmObjects202609TasksTaskIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/tasks/:taskId/associations/:toObjectType',
    getCrmObjects202609TasksTaskIdAssociationsToObjectTypeHandler(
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
