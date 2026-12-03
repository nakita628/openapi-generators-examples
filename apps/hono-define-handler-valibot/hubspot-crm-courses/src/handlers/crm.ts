import { Hono } from 'hono'
import {
  getCrmObjects2026090410Handler,
  postCrmObjects2026090410Handler,
  postCrmObjects2026090410BatchArchiveHandler,
  postCrmObjects2026090410BatchCreateHandler,
  postCrmObjects2026090410BatchReadHandler,
  postCrmObjects2026090410BatchUpdateHandler,
  postCrmObjects2026090410BatchUpsertHandler,
  postCrmObjects2026090410SearchHandler,
  getCrmObjects2026090410CourseIdHandler,
  deleteCrmObjects2026090410CourseIdHandler,
  patchCrmObjects2026090410CourseIdHandler,
  postCrmObjects202609CoursesGdprDeleteHandler,
  postCrmObjects202609CoursesMergeHandler,
  getCrmObjects202609CoursesCourseIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/0-410',
    getCrmObjects2026090410Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-410',
    postCrmObjects2026090410Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-410/batch/archive',
    postCrmObjects2026090410BatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-410/batch/create',
    postCrmObjects2026090410BatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-410/batch/read',
    postCrmObjects2026090410BatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-410/batch/update',
    postCrmObjects2026090410BatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-410/batch/upsert',
    postCrmObjects2026090410BatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/0-410/search',
    postCrmObjects2026090410SearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/0-410/:courseId',
    getCrmObjects2026090410CourseIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/0-410/:courseId',
    deleteCrmObjects2026090410CourseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/0-410/:courseId',
    patchCrmObjects2026090410CourseIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/courses/gdpr-delete',
    postCrmObjects202609CoursesGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/courses/merge',
    postCrmObjects202609CoursesMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/courses/:courseId/associations/:toObjectType',
    getCrmObjects202609CoursesCourseIdAssociationsToObjectTypeHandler(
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
