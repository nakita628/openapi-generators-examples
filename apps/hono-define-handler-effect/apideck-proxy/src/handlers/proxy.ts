import { Hono } from 'hono'
import {
  getProxyHandler,
  putProxyHandler,
  postProxyHandler,
  deleteProxyHandler,
  optionsProxyHandler,
  patchProxyHandler,
} from '../routes'

export const proxyHandler = new Hono()
  .get(
    '/proxy',
    getProxyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/proxy',
    putProxyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/proxy',
    postProxyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/proxy',
    deleteProxyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/proxy',
    optionsProxyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/proxy',
    patchProxyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
