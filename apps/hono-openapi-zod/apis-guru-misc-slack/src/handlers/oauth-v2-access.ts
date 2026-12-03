import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  describeRoute({
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/oauth.v2.access',
    },
    operationId: 'oauth_v2_access',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  access_token: 'xoxb-17653672481-19874698323-pdFZKVeTuE8sk7oOcBrzbqgy',
                  app_id: 'A0KRD7HC3',
                  authed_user: {
                    access_token: 'xoxp-1234',
                    id: 'U1234',
                    scope: 'chat:write',
                    token_type: 'user',
                  },
                  bot_user_id: 'U0KRQLJ9H',
                  enterprise: { id: 'E12345678', name: 'slack-sports' },
                  ok: true,
                  scope: 'commands,incoming-webhook',
                  team: { id: 'T9TK3CUKW', name: 'Slack Softball Team' },
                  token_type: 'bot',
                },
              },
            },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Successful token request with scopes for both a bot user and a user token',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_client_id', ok: false } } },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['oauth.v2', 'oauth'],
  }),
  validator(
    'query',
    z.object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      code: z.string(),
      redirect_uri: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
