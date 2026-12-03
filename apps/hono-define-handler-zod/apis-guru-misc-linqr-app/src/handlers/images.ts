import { Hono } from 'hono'
import {
  getImagesHandler,
  postImagesHandler,
  getImagesIdHandler,
  deleteImagesIdHandler,
} from '../routes'

export const imagesHandler = new Hono()
  .get(
    '/images',
    getImagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/images',
    postImagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:id',
    getImagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/images/:id',
    deleteImagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
