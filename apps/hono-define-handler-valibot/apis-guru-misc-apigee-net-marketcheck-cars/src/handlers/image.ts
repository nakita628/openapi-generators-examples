import { Hono } from 'hono'
import { getImageCacheCarListingIDImageIDHandler } from '../routes'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  getImageCacheCarListingIDImageIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
