import { Hono } from 'hono'
import { postImageAvatarHandler } from '../routes'

export const imageHandler = new Hono().post(
  '/image/avatar',
  postImageAvatarHandler(async (c) => { throw new Error('Not implemented') }),
)
