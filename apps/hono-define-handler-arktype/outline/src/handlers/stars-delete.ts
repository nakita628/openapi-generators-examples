import { Hono } from 'hono'
import { postStarsDeleteHandler } from '../routes'

export const starsDeleteHandler = new Hono().post(
  '/stars.delete',
  postStarsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
