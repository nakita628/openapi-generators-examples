import { Hono } from 'hono'
import {
  getProxyAnyPathHandler,
  putProxyAnyPathHandler,
  postProxyAnyPathHandler,
  deleteProxyAnyPathHandler,
  patchProxyAnyPathHandler,
} from '../routes'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    getProxyAnyPathHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/proxy/:anyPath',
    putProxyAnyPathHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/proxy/:anyPath',
    postProxyAnyPathHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/proxy/:anyPath',
    deleteProxyAnyPathHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/proxy/:anyPath',
    patchProxyAnyPathHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
