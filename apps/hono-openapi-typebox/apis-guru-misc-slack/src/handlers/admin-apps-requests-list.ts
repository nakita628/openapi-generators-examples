import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const adminAppsRequestsListHandler = new Hono().get(
  '/admin.apps.requests.list',
  describeRoute({
    description: 'List app requests for a team/workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.apps.requests.list',
    },
    operationId: 'admin_apps_requests_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  app_requests: [
                    {
                      app: {
                        additional_info: '',
                        app_directory_url: 'https://acmecorp.slack.com/apps/A061BL8RQ0-test-app',
                        app_homepage_url: '',
                        description: '',
                        help_url: '',
                        icons: {
                          image_1024: '/cdn/15258203/img/testapp/service_1024.png',
                          image_128: '/cdn/157258203/img/testapp/service_128.png',
                          image_192: '/cdn/157258203/img/testapp/service_192.png',
                          image_32: '/cdn/157658203/img/testapp/service_32.png',
                          image_36: '/cdn/157658203/img/testapp/service_36.png',
                          image_48: '/cdn/157658203/img/testapp/service_48.png',
                          image_512: '/cdn/15758203/img/testapp/service_512.png',
                          image_64: '/cdn/157658203/img/testapp/service_64.png',
                          image_72: '/cdn/157658203/img/testapp/service_72.png',
                          image_96: '/cdn/157658203/img/testapp/service_96.png',
                        },
                        id: 'A061BL8RQ0',
                        is_app_directory_approved: true,
                        is_internal: false,
                        name: 'Test App',
                        privacy_policy_url: 'https://testapp.com/privacy',
                      },
                      date_created: 1578956327,
                      id: 'Ar0XJGFLMLS',
                      message: 'test test again',
                      previous_resolution: null,
                      scopes: [
                        {
                          description: 'Post messages to specific channels in Slack',
                          is_sensitive: false,
                          name: 'incoming-webhook',
                          token_type: 'user',
                        },
                      ],
                      team: { domain: 'acmecorp', id: 'T0M94LNUCR', name: 'Acme Corp' },
                      user: { email: 'janedoe@example.com', id: 'W08RA9G5HR', name: 'Jane Doe' },
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: '' },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
            examples: {
              response: {
                value: {
                  error: 'missing_scope',
                  needed: 'admin.apps:read',
                  ok: false,
                  provided: 'read,client,admin,identify,post,apps',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.apps:read'] }],
    tags: ['admin.apps.requests', 'admin'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        team_id: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
