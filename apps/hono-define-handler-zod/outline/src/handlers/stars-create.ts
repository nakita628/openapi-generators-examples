import { Hono } from 'hono'
import { postStarsCreateHandler } from '../routes'

export const starsCreateHandler = new Hono().post(
  '/stars.create',
  postStarsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
