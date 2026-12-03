import { Hono } from 'hono'
import { getSharedItemsFoldersHandler } from '../routes'

export const sharedItemsFoldersHandler = new Hono().get(
  '/shared_items#folders',
  getSharedItemsFoldersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
