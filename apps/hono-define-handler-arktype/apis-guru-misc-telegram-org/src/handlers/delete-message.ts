import { Hono } from 'hono'
import { postDeleteMessageHandler } from '../routes'

export const deleteMessageHandler = new Hono().post(
  '/deleteMessage',
  postDeleteMessageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
