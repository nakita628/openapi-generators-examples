import { Hono } from 'hono'
import { postForwardHandler } from '../routes'

export const forwardHandler = new Hono().post(
  '/forward',
  postForwardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
