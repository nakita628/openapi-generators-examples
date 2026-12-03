import { Elysia } from 'elysia'
import { HooksModel } from './model'

export const hooks = new Elysia()
  .get('/hooks/:integrationId/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: HooksModel.getHooksIntegrationIdTokenParams,
    response: {
      200: HooksModel.getHooksIntegrationIdTokenResponse200,
      429: HooksModel.getHooksIntegrationIdTokenResponse429,
    },
    detail: {
      tags: ['Incoming Webhooks'],
      summary: 'Execute Incoming Webhook',
      description:
        "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
      operationId: 'get-hooks-integrationId-token',
    },
  })
  .post('/hooks/:integrationId/:token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HooksModel.postHooksIntegrationIdTokenParams,
    body: HooksModel.postHooksIntegrationIdTokenBody,
    response: {
      200: HooksModel.postHooksIntegrationIdTokenResponse200,
      429: HooksModel.postHooksIntegrationIdTokenResponse429,
    },
    detail: {
      tags: ['Incoming Webhooks'],
      summary: 'Execute Incoming Webhook',
      description:
        "Send data to an incoming webhook created under **Manage** → **Workspace** → **Integrations**. For setup details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nAuthentication uses the integration ID and token in the URL. User auth headers are not required.\n\nRequests are limited by the workspace API rate limiter (**Manage** → **Workspace** → **Settings** → **Rate Limiter** → **API Rate Limiter**). The limit is applied to the webhook path. The same webhook shares one rate-limit budget across different query strings and hosts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Rate limit keyed by webhook path only, ignoring query string and host. |",
      operationId: 'post-hooks-integrationId-token',
    },
  })
