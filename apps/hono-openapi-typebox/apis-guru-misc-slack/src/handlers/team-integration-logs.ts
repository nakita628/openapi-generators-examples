import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    logs: Type.Array(
                      Type.Object(
                        {
                          admin_app_id: Type.Optional(DefsAppIdSchema),
                          app_id: DefsAppIdSchema,
                          app_type: Type.String(),
                          change_type: Type.String(),
                          channel: Type.Optional(DefsChannelSchema),
                          date: Type.String(),
                          scope: Type.String(),
                          service_id: Type.Optional(Type.String()),
                          service_type: Type.Optional(Type.String()),
                          user_id: DefsUserIdSchema,
                          user_name: Type.String(),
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
                    description: 'Schema for successful response from team.integrationLogs method',
                  },
                ),
              ),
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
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
                    description: 'Schema for error response from team.integrationLogs method',
                  },
                ),
              ),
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
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        app_id: Type.Optional(Type.String()),
        change_type: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        service_id: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
