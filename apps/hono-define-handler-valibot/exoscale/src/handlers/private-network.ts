import { Hono } from 'hono'
import {
  putPrivateNetworkIdAttachHandler,
  putPrivateNetworkIdUpdateIpHandler,
  getPrivateNetworkHandler,
  postPrivateNetworkHandler,
  putPrivateNetworkIdDetachHandler,
  getPrivateNetworkIdHandler,
  putPrivateNetworkIdHandler,
  deletePrivateNetworkIdHandler,
  deletePrivateNetworkIdFieldHandler,
} from '../routes'

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    putPrivateNetworkIdAttachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/private-network/:id:update-ip',
    putPrivateNetworkIdUpdateIpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/private-network',
    getPrivateNetworkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/private-network',
    postPrivateNetworkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/private-network/:id:detach',
    putPrivateNetworkIdDetachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/private-network/:id',
    getPrivateNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/private-network/:id',
    putPrivateNetworkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/private-network/:id',
    deletePrivateNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/private-network/:id/:field',
    deletePrivateNetworkIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
