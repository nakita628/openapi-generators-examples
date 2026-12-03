import { Hono } from 'hono'
import {
  getMediaHandler,
  postMediaHandler,
  getMediaIdHandler,
  deleteMediaIdHandler,
} from '../routes'

export const mediaHandler = new Hono()
  .get(
    '/media',
    getMediaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media',
    postMediaHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/:id',
    getMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media/:id',
    deleteMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
