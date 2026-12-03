import { Hono } from 'hono'
import { getChildrenSha1CountCursorHandler } from '../routes'

export const childrenHandler = new Hono().get(
  '/children/:sha1/:count/:cursor',
  getChildrenSha1CountCursorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
