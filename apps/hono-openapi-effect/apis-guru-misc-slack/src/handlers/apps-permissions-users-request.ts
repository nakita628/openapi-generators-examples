import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const appsPermissionsUsersRequestHandler = new Hono().get(
  '/apps.permissions.users.request',
  describeRoute({
    description:
      'Enables an app to trigger a permissions modal to grant an app access to a user access scope.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.permissions.users.request',
    },
    operationId: 'apps_permissions_users_request',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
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
        description: 'Standard success response when used with a user token',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_trigger_id', ok: false } } },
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
        description: 'Standard failure response when trigger_id is invalid',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions.users', 'apps'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        scopes: Schema.String,
        trigger_id: Schema.String,
        user: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
