import { Hono } from 'hono'
import { postUntagResourceResourceArnTagKeysHandler } from '../routes'

export const untagResourceHandler = new Hono().post(
  '/untagResource/:resourceArn#tagKeys',
  postUntagResourceResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
