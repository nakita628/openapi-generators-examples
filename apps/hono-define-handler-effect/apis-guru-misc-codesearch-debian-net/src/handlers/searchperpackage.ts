import { Hono } from 'hono'
import { getSearchperpackageHandler } from '../routes'

export const searchperpackageHandler = new Hono().get(
  '/searchperpackage',
  getSearchperpackageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
