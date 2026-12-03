import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminEmojiAddAliasHandler = new Hono().post(
  '/admin.emoji.addAlias',
  describeRoute({
    description: 'Add an emoji alias.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.emoji.addAlias',
    },
    operationId: 'admin_emoji_addAlias',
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
    security: [{ slackAuth: ['admin.teams:write'] }],
    tags: ['admin.emoji', 'admin'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        alias_for: Schema.String.annotate({ description: 'The alias of the emoji.' }),
        name: Schema.String.annotate({
          description:
            'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `admin.teams:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
