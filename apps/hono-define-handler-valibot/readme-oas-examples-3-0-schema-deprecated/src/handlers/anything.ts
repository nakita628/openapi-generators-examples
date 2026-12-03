import { Hono } from 'hono'
import { postAnythingHandler } from '../routes'

export const anythingHandler = new Hono().post(
  '/anything',
  postAnythingHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
