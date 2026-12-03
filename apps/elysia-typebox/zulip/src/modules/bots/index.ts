import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { BotsModel } from './model'

export const bots = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/bots/:bot_id/api_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.getBotApiKeyParams,
    response: { 200: BotsModel.getBotApiKeyResponse200, 400: BotsModel.getBotApiKeyResponse400 },
    detail: {
      tags: ['users'],
      summary: "Get a bot's API key",
      description:
        "Fetch the API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n\n**Changes**: New in Zulip 12.0 (feature level 463).\n",
      operationId: 'get-bot-api-key',
    },
  })
  .post('/bots/:bot_id/api_key/regenerate', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.regenerateBotApiKeyParams,
    response: {
      200: BotsModel.regenerateBotApiKeyResponse200,
      400: BotsModel.regenerateBotApiKeyResponse400,
    },
    detail: {
      tags: ['users'],
      summary: "Regenerate a bot's API key",
      description:
        "Generate a new API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n",
      operationId: 'regenerate-bot-api-key',
    },
  })
