import { Hono } from 'hono'
import { getStarsListHandler } from '../routes'

export const starsListHandler = new Hono().get(
  '/stars.list',
  getStarsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
