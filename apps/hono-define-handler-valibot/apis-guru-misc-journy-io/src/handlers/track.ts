import { Hono } from 'hono'
import { postTrackHandler } from '../routes'

export const trackHandler = new Hono().post(
  '/track',
  postTrackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
