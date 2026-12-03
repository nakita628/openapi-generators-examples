import { Hono } from 'hono'
import { getV2InstagramHashtagsCleanerHandler } from '../routes'

export const v2Handler = new Hono().get(
  '/v2/instagram/hashtags-cleaner',
  getV2InstagramHashtagsCleanerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
