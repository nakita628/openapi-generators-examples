import { Hono } from 'hono'
import {
  postRecordsHandler,
  getRecordsRecordGidHandler,
  putRecordsRecordGidHandler,
  deleteRecordsRecordGidHandler,
  getRecordsRecordGidStoriesHandler,
  postRecordsRecordGidStoriesHandler,
} from '../routes'

export const recordsHandler = new Hono()
  .post(
    '/records',
    postRecordsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/records/:record_gid',
    getRecordsRecordGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/records/:record_gid',
    putRecordsRecordGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/records/:record_gid',
    deleteRecordsRecordGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/records/:record_gid/stories',
    getRecordsRecordGidStoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/records/:record_gid/stories',
    postRecordsRecordGidStoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
