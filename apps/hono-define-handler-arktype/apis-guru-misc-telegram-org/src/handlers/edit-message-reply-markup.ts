import { Hono } from 'hono'
import { postEditMessageReplyMarkupHandler } from '../routes'

export const editMessageReplyMarkupHandler = new Hono().post(
  '/editMessageReplyMarkup',
  postEditMessageReplyMarkupHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
