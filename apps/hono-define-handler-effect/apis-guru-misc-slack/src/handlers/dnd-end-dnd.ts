import { Hono } from 'hono'
import { postDndEndDndHandler } from '../routes'

export const dndEndDndHandler = new Hono().post(
  '/dnd.endDnd',
  postDndEndDndHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
