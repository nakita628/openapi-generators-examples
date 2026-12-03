import { Hono } from 'hono'
import { postEditMessageCaptionHandler } from '../routes'

export const editMessageCaptionHandler = new Hono().post(
  '/editMessageCaption',
  postEditMessageCaptionHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
