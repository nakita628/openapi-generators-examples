import { Hono } from 'hono'
import { postWhispersHandler } from '../routes'

export const whispersHandler = new Hono().post(
  '/whispers',
  postWhispersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
