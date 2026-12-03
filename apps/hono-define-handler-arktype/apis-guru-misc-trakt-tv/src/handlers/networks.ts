import { Hono } from 'hono'
import { getNetworksHandler } from '../routes'

export const networksHandler = new Hono().get(
  '/networks',
  getNetworksHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
