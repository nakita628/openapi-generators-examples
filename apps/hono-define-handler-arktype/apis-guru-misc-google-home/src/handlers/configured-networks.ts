import { Hono } from 'hono'
import { getConfiguredNetworksHandler } from '../routes'

export const configuredNetworksHandler = new Hono().get(
  '/configured_networks',
  getConfiguredNetworksHandler(async (c) => { throw new Error('Not implemented') }),
)
