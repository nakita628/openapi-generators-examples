import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsPagingSchema } from '../components'

export const starsListHandler = new Hono().get(
  '/stars.list',
  describeRoute({
    description: 'Lists stars for a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/stars.list',
    },
    operationId: 'stars_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({
                items: 'unknown[]',
                ok: DefsOkTrueSchema,
                'paging?': ObjsPagingSchema,
                '+': 'reject',
              }).describe('Schema for successful response from stars.list method'),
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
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
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from stars.list method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['stars:read'] }],
    tags: ['stars'],
  }),
  validator(
    'query',
    type({
      'token?': 'string',
      'count?': 'string',
      'page?': 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
