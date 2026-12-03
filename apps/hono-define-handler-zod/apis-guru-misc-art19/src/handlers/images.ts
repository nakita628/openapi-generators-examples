import { Hono } from 'hono'
import { getImagesHandler, getImagesIdHandler } from '../routes'

export const imagesHandler = new Hono()
  .get(
    '/images',
    getImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:id',
    getImagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
