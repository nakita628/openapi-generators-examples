import { Hono } from 'hono'
import { postDndSetSnoozeHandler } from '../routes'

export const dndSetSnoozeHandler = new Hono().post(
  '/dnd.setSnooze',
  postDndSetSnoozeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
