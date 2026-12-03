import { Hono } from 'hono'
import { getComicIdInfo0JsonHandler } from '../routes'

export const comicIdHandler = new Hono().get(
  '/:comicId/info.0.json',
  getComicIdInfo0JsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
