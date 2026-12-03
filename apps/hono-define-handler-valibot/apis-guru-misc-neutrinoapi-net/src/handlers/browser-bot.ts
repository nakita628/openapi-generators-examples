import { Hono } from 'hono'
import { postBrowserBotHandler } from '../routes'

export const browserBotHandler = new Hono().post(
  '/browser-bot',
  postBrowserBotHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
