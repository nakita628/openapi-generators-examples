import { Hono } from 'hono'
import { postLocationHandler } from '../routes'

export const locationHandler = new Hono().post(
  '/location',
  postLocationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
