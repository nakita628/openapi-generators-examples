import { Hono } from 'hono'
import { getBotStorageHandler, putBotStorageHandler, deleteBotStorageHandler } from '../routes'

export const botStorageHandler = new Hono()
  .get(
    '/bot_storage',
    getBotStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bot_storage',
    putBotStorageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bot_storage',
    deleteBotStorageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
