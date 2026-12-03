import { Hono } from 'hono'
import {
  getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler,
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler,
  deleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler,
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextHandler,
  postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeHandler,
} from '../routes'

export const botsHandler = new Hono()
  .get(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    deleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/text',
    postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/utterance#Content-Type',
    postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
