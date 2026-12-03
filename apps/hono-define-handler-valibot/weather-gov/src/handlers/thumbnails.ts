import { Hono } from 'hono'
import { getThumbnailsSatelliteAreaHandler } from '../routes'

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  getThumbnailsSatelliteAreaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
