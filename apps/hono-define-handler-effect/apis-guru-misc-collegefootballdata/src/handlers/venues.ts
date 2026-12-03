import { Hono } from 'hono'
import { getVenuesHandler } from '../routes'

export const venuesHandler = new Hono().get(
  '/venues',
  getVenuesHandler(async (c) => { throw new Error('Not implemented') }),
)
