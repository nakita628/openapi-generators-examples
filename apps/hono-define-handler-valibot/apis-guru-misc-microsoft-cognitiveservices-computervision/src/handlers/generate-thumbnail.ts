import { Hono } from 'hono'
import { postGenerateThumbnailHandler } from '../routes'

export const generateThumbnailHandler = new Hono().post(
  '/generateThumbnail',
  postGenerateThumbnailHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
