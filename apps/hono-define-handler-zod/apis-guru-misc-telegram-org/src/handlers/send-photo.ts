import { Hono } from 'hono'
import { postSendPhotoHandler } from '../routes'

export const sendPhotoHandler = new Hono().post(
  '/sendPhoto',
  postSendPhotoHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
