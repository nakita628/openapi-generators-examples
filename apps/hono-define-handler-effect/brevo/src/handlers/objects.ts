import { Hono } from 'hono'
import {
  postObjectsObjectTypeBatchUpsertHandler,
  getObjectsObjectTypeRecordsHandler,
  postObjectsObjectTypeBatchDeleteHandler,
  getObjectsObjectTypeAssociatedRecordsHandler,
} from '../routes'

export const objectsHandler = new Hono()
  .post(
    '/objects/:object_type/batch/upsert',
    postObjectsObjectTypeBatchUpsertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/:object_type/records',
    getObjectsObjectTypeRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/:object_type/batch/delete',
    postObjectsObjectTypeBatchDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/:object_type/associated-records',
    getObjectsObjectTypeAssociatedRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
