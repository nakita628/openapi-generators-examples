import { Hono } from 'hono'
import { postDumpsHandler } from '../routes'

export const dumpsHandler = new Hono().post(
  '/dumps',
  postDumpsHandler(async (c) => { throw new Error('Not implemented') }),
)
