import { Hono } from 'hono'
import { postChatUnfurlHandler } from '../routes'

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  postChatUnfurlHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
