import { Hono } from 'hono'
import { getImagesHandler } from '../routes'

export const imagesHandler = new Hono().get(
  '/images',
  getImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
