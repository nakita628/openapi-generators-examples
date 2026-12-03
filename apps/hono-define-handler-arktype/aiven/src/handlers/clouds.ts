import { Hono } from 'hono'
import { getCloudsHandler } from '../routes'

export const cloudsHandler = new Hono().get(
  '/clouds',
  getCloudsHandler(async (c) => { throw new Error('Not implemented') }),
)
