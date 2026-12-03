import { Hono } from 'hono'
import { getInflectionsHandler } from '../routes'

export const inflectionsHandler = new Hono().get(
  '/inflections',
  getInflectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
