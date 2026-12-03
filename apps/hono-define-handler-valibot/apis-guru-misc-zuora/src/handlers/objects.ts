import { Hono } from 'hono'
import {
  postObjectsBatchDefaultObjectHandler,
  getObjectsDefinitionsDefaultHandler,
  postObjectsDefinitionsDefaultHandler,
  getObjectsDefinitionsDefaultObjectHandler,
  deleteObjectsDefinitionsDefaultObjectHandler,
  getObjectsJobsHandler,
  postObjectsJobsHandler,
  getObjectsJobsIdHandler,
  getObjectsJobsIdErrorsHandler,
  postObjectsJobsIdFilesHandler,
  postObjectsMigrationsHandler,
  getObjectsRecordsDefaultObjectHandler,
  postObjectsRecordsDefaultObjectHandler,
  getObjectsRecordsDefaultObjectIdHandler,
  putObjectsRecordsDefaultObjectIdHandler,
  deleteObjectsRecordsDefaultObjectIdHandler,
  patchObjectsRecordsDefaultObjectIdHandler,
} from '../routes'

export const objectsHandler = new Hono()
  .post(
    '/objects/batch/default/:object',
    postObjectsBatchDefaultObjectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/definitions/default',
    getObjectsDefinitionsDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/definitions/default',
    postObjectsDefinitionsDefaultHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/definitions/default/:object',
    getObjectsDefinitionsDefaultObjectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/objects/definitions/default/:object',
    deleteObjectsDefinitionsDefaultObjectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/jobs',
    getObjectsJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/jobs',
    postObjectsJobsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/jobs/:id',
    getObjectsJobsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/jobs/:id/errors',
    getObjectsJobsIdErrorsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/jobs/:id/files',
    postObjectsJobsIdFilesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/migrations',
    postObjectsMigrationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/records/default/:object',
    getObjectsRecordsDefaultObjectHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/records/default/:object',
    postObjectsRecordsDefaultObjectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/records/default/:object/:id',
    getObjectsRecordsDefaultObjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/objects/records/default/:object/:id',
    putObjectsRecordsDefaultObjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/objects/records/default/:object/:id',
    deleteObjectsRecordsDefaultObjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/objects/records/default/:object/:id',
    patchObjectsRecordsDefaultObjectIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
