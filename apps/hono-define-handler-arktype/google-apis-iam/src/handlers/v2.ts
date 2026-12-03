import { Hono } from 'hono'
import {
  getV2NameHandler,
  putV2NameHandler,
  deleteV2NameHandler,
  getV2ParentHandler,
  postV2ParentHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/:name',
    putV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent',
    getV2ParentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent',
    postV2ParentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
