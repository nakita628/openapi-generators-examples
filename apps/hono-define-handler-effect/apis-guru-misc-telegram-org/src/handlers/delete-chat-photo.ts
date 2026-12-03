import { Hono } from 'hono'
import { postDeleteChatPhotoHandler } from '../routes'

export const deleteChatPhotoHandler = new Hono().post(
  '/deleteChatPhoto',
  postDeleteChatPhotoHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
