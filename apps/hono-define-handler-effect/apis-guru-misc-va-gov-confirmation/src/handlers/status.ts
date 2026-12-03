import { Hono } from 'hono'
import { postStatusHandler } from '../routes'

export const statusHandler = new Hono().post(
  '/status',
  postStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
