import { Hono } from 'hono'
import { postStarsRemoveHandler } from '../routes'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  postStarsRemoveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
