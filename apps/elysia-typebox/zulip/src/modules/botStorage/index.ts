import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { BotStorageModel } from './model'

export const botStorage = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/bot_storage', ({ query }) => { throw new Error('Not implemented') }, {
    query: BotStorageModel.getBotStorageQuery,
    response: {
      200: BotStorageModel.getBotStorageResponse200,
      400: BotStorageModel.getBotStorageResponse400,
    },
    detail: {
      tags: ['bots'],
      summary: "Get a bot's stored data",
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nRetrieve [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      operationId: 'get-bot-storage',
    },
  })
  .put('/bot_storage', ({ body }) => { throw new Error('Not implemented') }, {
    body: BotStorageModel.updateBotStorageBody,
    response: { 200: 'JsonSuccess', 400: BotStorageModel.updateBotStorageResponse400 },
    detail: {
      tags: ['bots'],
      summary: "Update a bot's stored data",
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nAdd or update [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\nEach bot has a limited storage set by the server, which normally is a\ndefault of 10,000,000 characters.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      operationId: 'update-bot-storage',
    },
  })
  .delete('/bot_storage', ({ body }) => { throw new Error('Not implemented') }, {
    body: BotStorageModel.removeBotStorageBody,
    response: { 200: 'JsonSuccess', 400: BotStorageModel.removeBotStorageResponse400 },
    detail: {
      tags: ['bots'],
      summary: "Remove a bot's stored data",
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nDelete [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      operationId: 'remove-bot-storage',
    },
  })
