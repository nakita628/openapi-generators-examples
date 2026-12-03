import { Hono } from 'hono'
import { getParentsSha1CountCursorHandler } from '../routes'

export const parentsHandler = new Hono().get(
  '/parents/:sha1/:count/:cursor',
  getParentsSha1CountCursorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
