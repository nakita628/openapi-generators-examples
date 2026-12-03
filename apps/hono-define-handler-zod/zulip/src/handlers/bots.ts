import { Hono } from 'hono'
import { getBotsBotIdApiKeyHandler, postBotsBotIdApiKeyRegenerateHandler } from '../routes'

export const botsHandler = new Hono()
  .get(
    '/bots/:bot_id/api_key',
    getBotsBotIdApiKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bots/:bot_id/api_key/regenerate',
    postBotsBotIdApiKeyRegenerateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
