import { Hono } from 'hono'
import { postStarsAddHandler } from '../routes'

export const starsAddHandler = new Hono().post(
  '/stars.add',
  postStarsAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
