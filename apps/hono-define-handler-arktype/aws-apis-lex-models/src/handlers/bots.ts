import { Hono } from 'hono'
import {
  postBotsNameVersionsHandler,
  deleteBotsNameHandler,
  getBotsBotNameAliasesNameHandler,
  putBotsBotNameAliasesNameHandler,
  deleteBotsBotNameAliasesNameHandler,
  getBotsBotNameAliasesAliasNameChannelsNameHandler,
  deleteBotsBotNameAliasesAliasNameChannelsNameHandler,
  deleteBotsNameVersionsVersionHandler,
  deleteBotsBotNameUtterancesUserIdHandler,
  getBotsNameVersionsVersionoraliasHandler,
  getBotsBotNameAliasesIndexHandler,
  getBotsBotNameAliasesAliasNameChannelsIndexHandler,
  getBotsNameVersionsIndexHandler,
  getBotsIndexHandler,
  getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeHandler,
  putBotsNameVersionsLATESTHandler,
} from '../routes'

export const botsHandler = new Hono()
  .post(
    '/bots/:name/versions',
    postBotsNameVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:name',
    deleteBotsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botName/aliases/:name',
    getBotsBotNameAliasesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:botName/aliases/:name',
    putBotsBotNameAliasesNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:botName/aliases/:name',
    deleteBotsBotNameAliasesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botName/aliases/:aliasName/channels/:name',
    getBotsBotNameAliasesAliasNameChannelsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:botName/aliases/:aliasName/channels/:name',
    deleteBotsBotNameAliasesAliasNameChannelsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:name/versions/:version',
    deleteBotsNameVersionsVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:botName/utterances/:userId',
    deleteBotsBotNameUtterancesUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:name/versions/:versionoralias',
    getBotsNameVersionsVersionoraliasHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botName/aliases/',
    getBotsBotNameAliasesIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botName/aliases/:aliasName/channels/',
    getBotsBotNameAliasesAliasNameChannelsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:name/versions/',
    getBotsNameVersionsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/',
    getBotsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botname/utterances#view=aggregation&bot_versions&status_type',
    getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:name/versions/$LATEST',
    putBotsNameVersionsLATESTHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
