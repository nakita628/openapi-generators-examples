import { Hono } from 'hono'
import {
  getDanglingHandler,
  postDanglingIndexUuidHandler,
  deleteDanglingIndexUuidHandler,
} from '../routes'

export const danglingHandler = new Hono()
  .get(
    '/_dangling',
    getDanglingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_dangling/:index_uuid',
    postDanglingIndexUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_dangling/:index_uuid',
    deleteDanglingIndexUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
