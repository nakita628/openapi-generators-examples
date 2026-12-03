import { Hono } from 'hono'
import { getIndustriesHandler } from '../routes'

export const industriesHandler = new Hono().get(
  '/industries',
  getIndustriesHandler(async (c) => { throw new Error('Not implemented') }),
)
