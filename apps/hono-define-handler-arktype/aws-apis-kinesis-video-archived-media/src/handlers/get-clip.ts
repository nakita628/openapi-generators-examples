import { Hono } from 'hono'
import { postGetClipHandler } from '../routes'

export const getClipHandler = new Hono().post(
  '/getClip',
  postGetClipHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
