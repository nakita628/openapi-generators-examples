import { Hono } from 'hono'
import {
  postBotBotNameAliasBotAliasUserUserIdSessionHandler,
  deleteBotBotNameAliasBotAliasUserUserIdSessionHandler,
  getBotBotNameAliasBotAliasUserUserIdSessionIndexHandler,
  postBotBotNameAliasBotAliasUserUserIdContentContentTypeHandler,
  postBotBotNameAliasBotAliasUserUserIdTextHandler,
} from '../routes'

export const botHandler = new Hono()
  .post(
    '/bot/:botName/alias/:botAlias/user/:userId/session',
    postBotBotNameAliasBotAliasUserUserIdSessionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bot/:botName/alias/:botAlias/user/:userId/session',
    deleteBotBotNameAliasBotAliasUserUserIdSessionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bot/:botName/alias/:botAlias/user/:userId/session/',
    getBotBotNameAliasBotAliasUserUserIdSessionIndexHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bot/:botName/alias/:botAlias/user/:userId/content#Content-Type',
    postBotBotNameAliasBotAliasUserUserIdContentContentTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bot/:botName/alias/:botAlias/user/:userId/text',
    postBotBotNameAliasBotAliasUserUserIdTextHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
