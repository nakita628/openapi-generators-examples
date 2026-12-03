import { Hono } from 'hono'
import { getGrantBlocksHandler } from '../routes'

export const grantBlocksHandler = new Hono().get(
  '/grant_blocks',
  getGrantBlocksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
