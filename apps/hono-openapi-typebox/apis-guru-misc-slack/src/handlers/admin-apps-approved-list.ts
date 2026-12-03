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

export const adminAppsApprovedListHandler = new Hono().get(
  '/admin.apps.approved.list',
  describeRoute({
    description: 'List approved apps for an org or workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.apps.approved.list',
    },
    operationId: 'admin_apps_approved_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  approved_apps: [
                    {
                      app: {
                        additional_info: '',
                        app_directory_url:
                          'https://myteam.enterprise.slack.com/apps/A0W7UKG8E-my-test-app',
                        app_homepage_url: 'https://www.slack.com',
                        description: 'test app',
                        help_url: 'https://www.slack.com',
                        icons: {
                          image_1024: 'https://3026743124446w96_2bd4ea1ad1f89a23c242_1024.png',
                          image_128: 'https://30267341249446w6_2bd4ea1ad1f89a23c242_128.png',
                          image_192: 'https://30267431249446w6_2bd4ea1ad1f89a23c242_192.png',
                          image_32: 'https://302674312496446w_2bd4ea1ad1f89a23c242_32.png',
                          image_36: 'https://302674312496446w_2bd4ea1ad1f89a23c242_36.png',
                          image_48: 'https://302674312496446w_2bd4ea1ad1f89a23c242_48.png',
                          image_512: 'https://30267431249446w6_2bd4ea1ad1f89a23c242_512.png',
                          image_64: 'https://302674312496446w_2bd4ea1ad1f89a23c242_64.png',
                          image_72: 'https://302674312496446w_2bd4ea1ad1f89a23c242_72.png',
                          image_96: 'https://302674312496446w_2bd4ea1ad1f89a23c242_96.png',
                          image_original:
                            'https://302674446w12496_2bd4ea1ad1f89a23c242_original.png',
                        },
                        id: 'A0W7UKG8E',
                        is_app_directory_approved: false,
                        is_internal: false,
                        name: 'My Test App',
                        privacy_policy_url: 'https://www.slack.com',
                      },
                      date_updated: 1574296707,
                      last_resolved_by: { actor_id: 'W0G82F4FD', actor_type: 'user' },
                      scopes: [
                        {
                          description:
                            'Add the ability for people to direct message or mention @my_test_app',
                          is_sensitive: true,
                          name: 'bot',
                          token_type: 'bot',
                        },
                      ],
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
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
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
    tags: ['admin.apps.approved', 'admin'],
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
        enterprise_id: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
