import { Hono } from 'hono'
import {
  getV2KeysLookupKeyHandler,
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameKeyStringHandler,
  postV2NameUndeleteHandler,
  getV2ParentKeysHandler,
  postV2ParentKeysHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/keys:lookupKey',
    getV2KeysLookupKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/keyString',
    getV2NameKeyStringHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:undelete',
    postV2NameUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/keys',
    getV2ParentKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/keys',
    postV2ParentKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
