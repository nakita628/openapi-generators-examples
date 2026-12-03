import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  describeRoute({
    description: 'Gets the integration logs for the current team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/team.integrationLogs',
    },
    operationId: 'team_integrationLogs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({
                  logs: z
                    .array(
                      z.strictObject({
                        admin_app_id: DefsAppIdSchema.exactOptional(),
                        app_id: DefsAppIdSchema,
                        app_type: z.string(),
                        change_type: z.string(),
                        channel: DefsChannelSchema.exactOptional(),
                        date: z.string(),
                        scope: z.string(),
                        service_id: z.string().exactOptional(),
                        service_type: z.string().exactOptional(),
                        user_id: DefsUserIdSchema,
                        user_name: z.string(),
                      }),
                    )
                    .min(1)
                    .refine((val) => new Set(val).size === val.length),
                  ok: DefsOkTrueSchema,
                  paging: ObjsPagingSchema,
                })
                .meta({
                  description: 'Schema for successful response from team.integrationLogs method',
                }),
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
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'user_is_bot',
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
                .meta({
                  description: 'Schema for error response from team.integrationLogs method',
                }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin'] }],
    tags: ['team'],
  }),
  validator(
    'query',
    z.object({
      token: z.string(),
      app_id: z.string().exactOptional(),
      change_type: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      service_id: z.string().exactOptional(),
      user: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
