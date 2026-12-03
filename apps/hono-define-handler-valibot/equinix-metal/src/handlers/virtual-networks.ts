import { Hono } from 'hono'
import { getVirtualNetworksIdHandler, deleteVirtualNetworksIdHandler } from '../routes'

export const virtualNetworksHandler = new Hono()
  .get(
    '/virtual-networks/:id',
    getVirtualNetworksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtual-networks/:id',
    deleteVirtualNetworksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
