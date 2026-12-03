import { Hono } from 'hono'
import {
  postBotsCreateHandler,
  getBotsTargetInviteHandler,
  postBotsTargetInviteHandler,
  getBotsBotIdHandler,
  deleteBotsBotIdHandler,
  patchBotsBotIdHandler,
  getBotsMeHandler,
  getBotsBotIdDiscoverHandler,
  putBotsBotIdDiscoverHandler,
  deleteBotsBotIdDiscoverHandler,
} from '../routes'

export const botsHandler = new Hono()
  .post(
    '/bots/create',
    postBotsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:target/invite',
    getBotsTargetInviteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bots/:target/invite',
    postBotsTargetInviteHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:bot_id',
    getBotsBotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:bot_id',
    deleteBotsBotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/bots/:bot_id',
    patchBotsBotIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/@me',
    getBotsMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:bot_id/discover',
    getBotsBotIdDiscoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:bot_id/discover',
    putBotsBotIdDiscoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:bot_id/discover',
    deleteBotsBotIdDiscoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
