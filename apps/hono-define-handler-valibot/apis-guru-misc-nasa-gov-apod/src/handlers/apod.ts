import { Hono } from 'hono'
import { getApodHandler } from '../routes'

export const apodHandler = new Hono().get(
  '/apod',
  getApodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
