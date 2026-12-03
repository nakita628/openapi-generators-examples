import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const dndInfoHandler = new Hono().get(
  '/dnd.info',
  describeRoute({
    description: "Retrieves a user's current Do Not Disturb status.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dnd.info',
    },
    operationId: 'dnd_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({
                  dnd_enabled: z.boolean(),
                  next_dnd_end_ts: z.int(),
                  next_dnd_start_ts: z.int(),
                  ok: DefsOkTrueSchema,
                  snooze_enabled: z.boolean().exactOptional(),
                  snooze_endtime: z.int().exactOptional(),
                  snooze_remaining: z.int().exactOptional(),
                })
                .meta({ description: 'Schema for successful response from dnd.info method' }),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'user_not_found',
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
                .meta({ description: 'Schema for error response from dnd.info method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['dnd:read'] }],
    tags: ['dnd'],
  }),
  validator(
    'query',
    z.object({ token: z.string().exactOptional(), user: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
