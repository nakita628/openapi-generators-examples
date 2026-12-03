import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { JwtModel } from './model'

export const jwt = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    UserBase: UserBaseSchema,
  })
  .post('/jwt/fetch_api_key', ({ body }) => { throw new Error('Not implemented') }, {
    body: JwtModel.jwtFetchApiKeyBody,
    response: { 200: JwtModel.jwtFetchApiKeyResponse200 },
    detail: {
      tags: ['authentication'],
      summary: 'Fetch an API key (JWT)',
      description:
        'This API endpoint is used by clients to implement JSON Web Token\n(JWT) authentication. Given a JWT identifying a Zulip user, it\nreturns a Zulip API key that the client can use to make requests\nas the user.\n\n!!! warn ""\n\n    **Note:** This endpoint is only useful for Zulip servers/organizations\n    with [JSON web token authentication][prod-jwt-auth] enabled.\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to manage API keys manually.\n\n**Changes**: New in Zulip 7.0 (feature level 160).\n\n[prod-jwt-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#json-web-tokens-jwt\n',
      operationId: 'jwt-fetch-api-key',
    },
  })
