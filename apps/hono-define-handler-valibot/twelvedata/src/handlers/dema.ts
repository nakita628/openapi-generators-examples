import { Hono } from 'hono'
import { getDemaHandler } from '../routes'

export const demaHandler = new Hono().get(
  '/dema',
  getDemaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
