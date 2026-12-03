import { Hono } from 'hono'
import {
  getCrmObjects202609ProjectsHandler,
  postCrmObjects202609ProjectsHandler,
  postCrmObjects202609ProjectsBatchArchiveHandler,
  postCrmObjects202609ProjectsBatchCreateHandler,
  postCrmObjects202609ProjectsBatchReadHandler,
  postCrmObjects202609ProjectsBatchUpdateHandler,
  postCrmObjects202609ProjectsBatchUpsertHandler,
  postCrmObjects202609ProjectsMergeHandler,
  postCrmObjects202609ProjectsSearchHandler,
  getCrmObjects202609ProjectsProjectIdHandler,
  deleteCrmObjects202609ProjectsProjectIdHandler,
  patchCrmObjects202609ProjectsProjectIdHandler,
  getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  postCrmObjects202609ObjectTypeGdprDeleteHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/projects',
    getCrmObjects202609ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects',
    postCrmObjects202609ProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects/batch/archive',
    postCrmObjects202609ProjectsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects/batch/create',
    postCrmObjects202609ProjectsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects/batch/read',
    postCrmObjects202609ProjectsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects/batch/update',
    postCrmObjects202609ProjectsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects/batch/upsert',
    postCrmObjects202609ProjectsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects/merge',
    postCrmObjects202609ProjectsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/projects/search',
    postCrmObjects202609ProjectsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/projects/:projectId',
    getCrmObjects202609ProjectsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/projects/:projectId',
    deleteCrmObjects202609ProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/projects/:projectId',
    patchCrmObjects202609ProjectsProjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/projects/:projectId/associations/:toObjectType',
    getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/objects/2026-09/:objectType/gdpr-delete',
    postCrmObjects202609ObjectTypeGdprDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
