import { Hono } from 'hono'
import { postTypingHandler } from '../routes'

export const typingHandler = new Hono().post(
  '/typing',
  postTypingHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
