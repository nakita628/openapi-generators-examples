import { Hono } from 'hono'
import {
  postPhotosHandler,
  getPhotosMultipleHandler,
  deletePhotosPhotoIdHandler,
  postPhotosPhotoIdRotateHandler,
} from '../routes'

export const photosHandler = new Hono()
  .post(
    '/photos',
    postPhotosHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/photos/multiple',
    getPhotosMultipleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/photos/:photo_id',
    deletePhotosPhotoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/photos/:photo_id/rotate',
    postPhotosPhotoIdRotateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
