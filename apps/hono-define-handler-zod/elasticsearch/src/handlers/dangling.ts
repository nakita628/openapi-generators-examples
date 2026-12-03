import { Hono } from 'hono'
import {
  postDanglingIndexUuidHandler,
  deleteDanglingIndexUuidHandler,
  getDanglingHandler,
} from '../routes'

export const danglingHandler = new Hono()
  .post(
    '/_dangling/:index_uuid',
    postDanglingIndexUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_dangling/:index_uuid',
    deleteDanglingIndexUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_dangling',
    getDanglingHandler(async (c) => { throw new Error('Not implemented') }),
  )
