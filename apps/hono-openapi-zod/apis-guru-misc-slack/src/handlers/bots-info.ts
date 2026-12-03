import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
} from '../components'

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  describeRoute({
    description: 'Gets information about a bot user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/bots.info',
    },
    operationId: 'bots_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  bot: {
                    app_id: 'A161CLERW',
                    deleted: false,
                    icons: {
                      image_36: 'https://...',
                      image_48: 'https://...',
                      image_72: 'https://...',
                    },
                    id: 'B061F7JD2',
                    name: 'beforebot',
                    updated: 1449272004,
                    user_id: 'U012ABCDEF',
                  },
                  ok: true,
                },
              },
            },
            schema: resolver(
              z
                .strictObject({
                  bot: z.strictObject({
                    app_id: DefsAppIdSchema,
                    deleted: z.boolean(),
                    icons: z.strictObject({
                      image_36: z.url(),
                      image_48: z.url(),
                      image_72: z.url(),
                    }),
                    id: DefsBotIdSchema,
                    name: z.string(),
                    updated: z.int(),
                    user_id: DefsUserIdSchema.exactOptional(),
                  }),
                  ok: DefsOkTrueSchema,
                })
                .meta({ description: 'Schema for successful response from bots.info method' }),
            ),
          },
        },
        description: 'When successful, returns bot info by bot ID.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'bot_not_found', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'bot_not_found',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'team_added_to_org',
                    'invalid_json',
                    'json_not_object',
                    'request_timeout',
                    'upgrade_required',
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from bots.info method' }),
            ),
          },
        },
        description: 'When no bot can be found, it returns an error.',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['bots'],
  }),
  validator('query', z.object({ token: z.string(), bot: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
