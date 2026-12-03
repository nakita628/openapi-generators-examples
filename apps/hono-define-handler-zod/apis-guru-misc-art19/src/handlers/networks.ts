import { Hono } from 'hono'
import { getNetworksHandler, getNetworksIdHandler } from '../routes'

export const networksHandler = new Hono()
  .get(
    '/networks',
    getNetworksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/networks/:id',
    getNetworksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
