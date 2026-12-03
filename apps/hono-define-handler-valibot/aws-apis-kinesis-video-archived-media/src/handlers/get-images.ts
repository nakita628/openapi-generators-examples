import { Hono } from 'hono'
import { postGetImagesHandler } from '../routes'

export const getImagesHandler = new Hono().post(
  '/getImages',
  postGetImagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
