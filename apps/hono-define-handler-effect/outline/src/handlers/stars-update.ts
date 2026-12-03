import { Hono } from 'hono'
import { postStarsUpdateHandler } from '../routes'

export const starsUpdateHandler = new Hono().post(
  '/stars.update',
  postStarsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
