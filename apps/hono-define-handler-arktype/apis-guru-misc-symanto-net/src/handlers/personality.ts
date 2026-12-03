import { Hono } from 'hono'
import { postPersonalityHandler } from '../routes'

export const personalityHandler = new Hono().post(
  '/personality',
  postPersonalityHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
