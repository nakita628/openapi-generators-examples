import { Hono } from 'hono'
import { getInfoHandler } from '../routes'

export const infoHandler = new Hono().get(
  '/info',
  getInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
