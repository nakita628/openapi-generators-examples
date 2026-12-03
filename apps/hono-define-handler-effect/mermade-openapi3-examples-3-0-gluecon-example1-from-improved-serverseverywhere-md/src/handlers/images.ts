import { Hono } from 'hono'
import {
  getImagesFilenameHandler,
  putImagesFilenameHandler,
  deleteImagesFilenameHandler,
} from '../routes'

export const imagesHandler = new Hono()
  .get(
    '/images/:filename',
    getImagesFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/images/:filename',
    putImagesFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/images/:filename',
    deleteImagesFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
