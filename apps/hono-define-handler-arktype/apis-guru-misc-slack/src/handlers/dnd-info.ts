import { Hono } from 'hono'
import { getDndInfoHandler } from '../routes'

export const dndInfoHandler = new Hono().get(
  '/dnd.info',
  getDndInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
