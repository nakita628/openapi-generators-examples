import { Hono } from 'hono'
import { getSingersHandler } from '../routes'

export const singersHandler = new Hono().get(
  '/singers',
  getSingersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
