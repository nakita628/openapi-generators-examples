import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const usersSetActiveHandler = new Hono().post(
  '/users.setActive',
  describeRoute({
    description: 'Marked a user as active. Deprecated and non-functional.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.setActive',
    },
    operationId: 'users_setActive',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema })
                .meta({
                  description: 'Schema for successful response from users.setActive method',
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
                    'ekm_access_denied',
                    'missing_scope',
                    'invalid_arguments',
                    'invalid_arg_name',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'team_added_to_org',
                    'request_timeout',
                    'fatal_error',
                    'internal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from users.setActive method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:write'] }],
    tags: ['users'],
  }),
  validator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
