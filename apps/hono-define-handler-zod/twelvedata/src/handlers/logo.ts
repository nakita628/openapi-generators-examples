import { Hono } from 'hono'
import { getLogoHandler } from '../routes'

export const logoHandler = new Hono().get(
  '/logo',
  getLogoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
