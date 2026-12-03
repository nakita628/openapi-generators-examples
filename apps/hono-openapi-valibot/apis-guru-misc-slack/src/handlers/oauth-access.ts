import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const oauthAccessHandler = new Hono().get(
  '/oauth.access',
  describeRoute({
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/oauth.access',
    },
    operationId: 'oauth_access',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  access_token: 'xoxp-XXXXXXXX-XXXXXXXX-XXXXX',
                  enterprise_id: null,
                  scope: 'groups:write',
                  team_id: 'TXXXXXXXXX',
                  team_name: 'Wyld Stallyns LLC',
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
        description: 'Successful user token negotiation for a single scope',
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
