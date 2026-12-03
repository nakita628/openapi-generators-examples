import { Hono } from 'hono'
import { postUntagResourceArnHandler } from '../routes'

export const untagHandler = new Hono().post(
  '/untag/:resourceArn',
  postUntagResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
