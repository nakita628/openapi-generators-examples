import { Hono } from 'hono'
import { getMetroAreaNetworksHandler, getMetroAreaNetworksIdHandler } from '../routes'

export const metroAreaNetworksHandler = new Hono()
  .get(
    '/metro-area-networks',
    getMetroAreaNetworksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metro-area-networks/:id',
    getMetroAreaNetworksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
