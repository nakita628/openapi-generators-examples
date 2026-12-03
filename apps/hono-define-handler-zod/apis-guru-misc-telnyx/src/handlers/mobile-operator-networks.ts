import { Hono } from 'hono'
import { getMobileOperatorNetworksHandler } from '../routes'

export const mobileOperatorNetworksHandler = new Hono().get(
  '/mobile_operator_networks',
  getMobileOperatorNetworksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
