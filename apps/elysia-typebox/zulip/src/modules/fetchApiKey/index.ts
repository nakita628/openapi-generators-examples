import { Elysia } from 'elysia'
import {
  ApiKeyResponseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { FetchApiKeyModel } from './model'

export const fetchApiKey = new Elysia()
  .model({
    ApiKeyResponse: ApiKeyResponseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/fetch_api_key', ({ body }) => { throw new Error('Not implemented') }, {
    body: FetchApiKeyModel.fetchApiKeyBody,
    response: { 200: 'ApiKeyResponse' },
    detail: {
      tags: ['authentication'],
      summary: 'Fetch an API key (production)',
      description:
        'This API endpoint is used by clients such as the Zulip mobile and\nterminal apps to implement password-based authentication. Given the\nuser\'s Zulip login credentials, it returns a Zulip API key that the client\ncan use to make requests as the user.\n\nThis endpoint is only useful for Zulip servers/organizations with\nEmailAuthBackend or LDAPAuthBackend enabled.\n\nThe Zulip mobile apps also support SSO/social authentication (GitHub\nauth, Google auth, SAML, etc.) that does not use this endpoint. Instead,\nthe mobile apps reuse the web login flow passing the `mobile_flow_otp` in\na webview, and the credentials are returned to the app (encrypted) via a redirect\nto a `zulip://` URL.\n\n!!! warn ""\n\n    **Note:** If you signed up using passwordless authentication and\n    never had a password, you can [reset your password](/help/change-your-password).\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to download an API key manually.\n\nIn a [Zulip development environment](https://zulip.readthedocs.io/en/latest/development/overview.html),\nsee also [the unauthenticated variant](/api/dev-fetch-api-key).\n',
      operationId: 'fetch-api-key',
    },
  })
