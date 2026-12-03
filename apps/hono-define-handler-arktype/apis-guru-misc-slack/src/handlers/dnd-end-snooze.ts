import { Hono } from 'hono'
import { postDndEndSnoozeHandler } from '../routes'

export const dndEndSnoozeHandler = new Hono().post(
  '/dnd.endSnooze',
  postDndEndSnoozeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
