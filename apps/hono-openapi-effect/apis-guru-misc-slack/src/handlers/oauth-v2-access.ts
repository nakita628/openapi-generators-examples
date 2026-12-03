import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
              ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkFalseSchema }).annotate({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.optionalKey(Schema.String),
        client_secret: Schema.optionalKey(Schema.String),
        code: Schema.String,
        redirect_uri: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
