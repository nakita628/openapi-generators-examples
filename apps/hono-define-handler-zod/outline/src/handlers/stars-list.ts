import { Hono } from 'hono'
import { postStarsListHandler } from '../routes'

export const starsListHandler = new Hono().post(
  '/stars.list',
  postStarsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
