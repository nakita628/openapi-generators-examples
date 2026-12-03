import { Hono } from 'hono'
import { postGetMediaHandler } from '../routes'

export const getMediaHandler = new Hono().post(
  '/getMedia',
  postGetMediaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
