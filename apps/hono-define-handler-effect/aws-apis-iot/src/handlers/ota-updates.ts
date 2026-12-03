import { Hono } from 'hono'
import {
  getOtaUpdatesOtaUpdateIdHandler,
  postOtaUpdatesOtaUpdateIdHandler,
  deleteOtaUpdatesOtaUpdateIdHandler,
  getOtaUpdatesHandler,
} from '../routes'

export const otaUpdatesHandler = new Hono()
  .get(
    '/otaUpdates/:otaUpdateId',
    getOtaUpdatesOtaUpdateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/otaUpdates/:otaUpdateId',
    postOtaUpdatesOtaUpdateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/otaUpdates/:otaUpdateId',
    deleteOtaUpdatesOtaUpdateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/otaUpdates',
    getOtaUpdatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
