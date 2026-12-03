import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const oauthTokenHandler = new Hono().get(
  '/oauth.token',
  describeRoute({
    description: 'Exchanges a temporary OAuth verifier code for a workspace token.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/oauth.token',
    },
    operationId: 'oauth_token',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  access_token: 'xoxa-access-token-string',
                  app_id: 'A012345678',
                  app_user_id: 'U0AB12ABC',
                  authorizing_user_id: 'U0HTT3Q0G',
                  installer_user_id: 'U061F7AUR',
                  ok: true,
                  permissions: [
                    {
                      resource_id: 0,
                      resource_type: 'channel',
                      scopes: ['channels:read', 'chat:write:user'],
                    },
                  ],
                  single_channel_id: 'C061EG9T2',
                  team_id: 'T061EG9Z9',
                  team_name: 'Subarachnoid Workspace',
                  token_type: 'app',
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description:
          'Success example using a workspace app produces a very different kind of response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_client_id', ok: false } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['oauth'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        client_id: v.string(),
        client_secret: v.string(),
        code: v.string(),
        redirect_uri: v.string(),
        single_channel: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
