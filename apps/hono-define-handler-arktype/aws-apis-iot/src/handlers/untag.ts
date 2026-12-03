import { Hono } from 'hono'
import { postUntagHandler } from '../routes'

export const untagHandler = new Hono().post(
  '/untag',
  postUntagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
