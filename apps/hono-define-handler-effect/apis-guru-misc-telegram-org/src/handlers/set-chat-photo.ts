import { Hono } from 'hono'
import { postSetChatPhotoHandler } from '../routes'

export const setChatPhotoHandler = new Hono().post(
  '/setChatPhoto',
  postSetChatPhotoHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
