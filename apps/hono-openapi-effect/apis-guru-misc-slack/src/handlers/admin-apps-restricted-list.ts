import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminAppsRestrictedListHandler = new Hono().get(
  '/admin.apps.restricted.list',
  describeRoute({
    description: 'List restricted apps for an org or workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.apps.restricted.list',
    },
    operationId: 'admin_apps_restricted_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  response_metadata: { next_cursor: '' },
                  restricted_apps: [
                    {
                      app: {
                        additional_info: '',
                        app_directory_url:
                          'https://myteam.enterprise.slack.com/apps/A0FDLP8M2L-my-test-app',
                        app_homepage_url: 'https://example.com',
                        description: 'A fun test app for Slack',
                        help_url: 'https://example.com',
                        icons: {
                          image_1024: 'https://1433265338rl878408_eb57dbc818daa4ba15d6_1024.png',
                          image_128: 'https://4332653438rl87808_eb57dbc818daa4ba15d6_128.png',
                          image_192: 'https://4332653438rl87808_eb57dbc818daa4ba15d6_192.png',
                          image_32: 'https://143326534038rl8788_eb57dbc818daa4ba15d6_32.png',
                          image_36: 'https://143326534038rl8788_eb57dbc818daa4ba15d6_36.png',
                          image_48: 'https://143326534038rl8788_eb57dbc818daa4ba15d6_48.png',
                          image_512: 'https://4332653438rl87808_eb57dbc818daa4ba15d6_512.png',
                          image_64: 'https://143326534038rl8788_eb57dbc818daa4ba15d6_64.png',
                          image_72: 'https://143326534038rl8788_eb57dbc818daa4ba15d6_72.png',
                          image_96: 'https://143326534038rl8788_eb57dbc818daa4ba15d6_96.png',
                          image_original:
                            'https://143338rl8782653408_eb57dbc818daa4ba15d6_original.png',
                        },
                        id: 'A0FDLP8M2L',
                        is_app_directory_approved: true,
                        is_internal: false,
                        name: 'My Test App',
                        privacy_policy_url: 'https://example.com',
                      },
                      date_updated: 1574296721,
                      last_resolved_by: { actor_id: 'W0G82LMFD', actor_type: 'user' },
                      scopes: [
                        {
                          description: 'Upload, edit, and delete files on the user‟s behalf',
                          is_sensitive: true,
                          name: 'files:write:user',
                          token_type: 'user',
                        },
                      ],
                    },
                  ],
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkFalseSchema }).annotate({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.apps:read'] }],
    tags: ['admin.apps.restricted', 'admin'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        cursor: Schema.optionalKey(Schema.String),
        team_id: Schema.optionalKey(Schema.String),
        enterprise_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
