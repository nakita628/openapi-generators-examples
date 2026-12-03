import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  describeRoute({
    description: 'Gets the access logs for the current team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/team.accessLogs',
    },
    operationId: 'team_accessLogs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  logins: [
                    {
                      count: 1,
                      country: 'US',
                      date_first: 1422922864,
                      date_last: 1422922864,
                      ip: '127.0.0.1',
                      isp: 'BigCo ISP',
                      region: 'CA',
                      user_agent:
                        'SlackWeb Mozilla/5.0 (Macintosh; Intel Mac OS X 10_10_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/41.0.2272.35 Safari/537.36',
                      user_id: 'U45678',
                      username: 'alice',
                    },
                    {
                      count: 1,
                      country: 'US',
                      date_first: 1422922493,
                      date_last: 1422922493,
                      ip: '127.0.0.1',
                      isp: 'BigCo ISP',
                      region: 'CA',
                      user_agent:
                        'SlackWeb Mozilla/5.0 (iPhone; CPU iPhone OS 8_1_3 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) Version/8.0 Mobile/12B466 Safari/600.1.4',
                      user_id: 'U12345',
                      username: 'white_rabbit',
                    },
                  ],
                  ok: true,
                  paging: { count: 100, page: 1, pages: 1, total: 2 },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    logins: Type.Array(
                      Type.Object(
                        {
                          count: Type.Integer(),
                          country: Type.Union([Type.String(), Type.Null()]),
                          date_first: Type.Integer(),
                          date_last: Type.Integer(),
                          ip: Type.Union([Type.String(), Type.Null()]),
                          isp: Type.Union([Type.String(), Type.Null()]),
                          region: Type.Union([Type.String(), Type.Null()]),
                          user_agent: Type.String(),
                          user_id: DefsUserIdSchema,
                          username: Type.String(),
                        },
                        { additionalProperties: false },
                      ),
                      { minItems: 1, uniqueItems: true },
                    ),
                    ok: DefsOkTrueSchema,
                    paging: ObjsPagingSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from team.accessLogs method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'This response demonstrates pagination and two access log entries.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'paid_only', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('paid_only'),
                      Type.Literal('over_pagination_limit'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                      Type.Literal('fatal_error'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from team.accessLogs method',
                  },
                ),
              ),
            ),
          },
        },
        description:
          'A workspace must be on a paid plan to use this method, otherwise the `paid_only` error is thrown:',
      },
    },
    security: [{ slackAuth: ['admin'] }],
    tags: ['team'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        before: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
