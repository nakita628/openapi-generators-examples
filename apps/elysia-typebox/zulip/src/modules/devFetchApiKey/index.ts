import { Elysia } from 'elysia'
import {
  ApiKeyResponseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { DevFetchApiKeyModel } from './model'

export const devFetchApiKey = new Elysia()
  .model({
    ApiKeyResponse: ApiKeyResponseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/dev_fetch_api_key', ({ body }) => { throw new Error('Not implemented') }, {
    body: DevFetchApiKeyModel.devFetchApiKeyBody,
    response: { 200: 'ApiKeyResponse' },
    detail: {
      tags: ['authentication'],
      summary: 'Fetch an API key (development only)',
      description:
        'For easy testing of mobile apps and other clients and against Zulip\ndevelopment servers, we support fetching a Zulip API key for any user\non the development server without authentication (so that they can\nimplement analogues of the one-click login process available for Zulip\ndevelopment servers on the web).\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
      operationId: 'dev-fetch-api-key',
    },
  })
