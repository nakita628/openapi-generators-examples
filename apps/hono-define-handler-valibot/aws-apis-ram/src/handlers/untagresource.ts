import { Hono } from 'hono'
import { postUntagresourceHandler } from '../routes'

export const untagresourceHandler = new Hono().post(
  '/untagresource',
  postUntagresourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
