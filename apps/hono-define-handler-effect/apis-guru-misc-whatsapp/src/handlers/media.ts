import { Hono } from 'hono'
import { postMediaHandler, getMediaMediaIdHandler, deleteMediaMediaIdHandler } from '../routes'

export const mediaHandler = new Hono()
  .post(
    '/media',
    postMediaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/:MediaId',
    getMediaMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media/:MediaId',
    deleteMediaMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
