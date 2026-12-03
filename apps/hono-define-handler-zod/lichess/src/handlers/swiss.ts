import { Hono } from 'hono'
import { getSwissIdTrfHandler } from '../routes'

export const swissHandler = new Hono().get(
  '/swiss/:id.trf',
  getSwissIdTrfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
