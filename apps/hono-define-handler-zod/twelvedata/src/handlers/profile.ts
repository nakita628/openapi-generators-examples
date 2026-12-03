import { Hono } from 'hono'
import { getProfileHandler } from '../routes'

export const profileHandler = new Hono().get(
  '/profile',
  getProfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
