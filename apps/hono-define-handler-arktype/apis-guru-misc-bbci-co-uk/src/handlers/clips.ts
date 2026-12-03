import { Hono } from 'hono'
import { getClipsPidHandler } from '../routes'

export const clipsHandler = new Hono().get(
  '/clips/:pid',
  getClipsPidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
