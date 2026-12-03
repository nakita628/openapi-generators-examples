import { Hono } from 'hono'
import { getLanguagesHandler } from '../routes'

export const languagesHandler = new Hono().get(
  '/languages',
  getLanguagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
