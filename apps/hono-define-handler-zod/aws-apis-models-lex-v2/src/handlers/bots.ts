import { Hono } from 'hono'
import {
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateHandler,
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler,
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler,
  putBotsIndexHandler,
  postBotsIndexHandler,
  putBotsBotIdBotaliasesIndexHandler,
  postBotsBotIdBotaliasesIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesIndexHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesIndexHandler,
  putBotsBotIdBotversionsIndexHandler,
  postBotsBotIdBotversionsIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler,
  getBotsBotIdIndexHandler,
  putBotsBotIdIndexHandler,
  deleteBotsBotIdIndexHandler,
  getBotsBotIdBotaliasesBotAliasIdIndexHandler,
  putBotsBotIdBotaliasesBotAliasIdIndexHandler,
  deleteBotsBotIdBotaliasesBotAliasIdIndexHandler,
  getBotsBotIdBotversionsBotVersionIndexHandler,
  deleteBotsBotIdBotversionsBotVersionIndexHandler,
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyHandler,
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler,
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler,
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler,
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler,
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler,
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler,
  deleteBotsBotIdUtterancesIndexHandler,
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler,
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataHandler,
  postBotsBotIdAggregatedutterancesIndexHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsHandler,
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsHandler,
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationHandler,
} from '../routes'

export const botsHandler = new Hono()
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchcreate',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchdelete',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchupdate',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/',
    putBotsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bots/',
    postBotsIndexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:botId/botaliases/',
    putBotsBotIdBotaliasesIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bots/:botId/botaliases/',
    postBotsBotIdBotaliasesIndexHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/',
    putBotsBotIdBotversionsBotVersionBotlocalesIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/',
    postBotsBotIdBotversionsBotVersionBotlocalesIndexHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/',
    putBotsBotIdBotversionsIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bots/:botId/botversions/',
    postBotsBotIdBotversionsIndexHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/bots/:botId/',
    getBotsBotIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:botId/',
    putBotsBotIdIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:botId/',
    deleteBotsBotIdIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botId/botaliases/:botAliasId/',
    getBotsBotIdBotaliasesBotAliasIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:botId/botaliases/:botAliasId/',
    putBotsBotIdBotaliasesBotAliasIdIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:botId/botaliases/:botAliasId/',
    deleteBotsBotIdBotaliasesBotAliasIdIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botId/botversions/:botVersion/',
    getBotsBotIdBotversionsBotVersionIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/',
    deleteBotsBotIdBotversionsBotVersionIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary',
    deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/bots/:botId/utterances/',
    deleteBotsBotIdUtterancesIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/',
    getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/metadata',
    getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/aggregatedutterances/',
    postBotsBotIdAggregatedutterancesIndexHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/list',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/intents',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/associatedtranscripts',
    postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/stopbotrecommendation',
    putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
