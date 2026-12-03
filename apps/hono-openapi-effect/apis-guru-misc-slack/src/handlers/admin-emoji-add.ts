import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminEmojiAddHandler = new Hono().post(
  '/admin.emoji.add',
  describeRoute({
    description: 'Add an emoji.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.emoji.add',
    },
    operationId: 'admin_emoji_add',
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
        name: Schema.String.annotate({
          description:
            'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
        }),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `admin.teams:write`',
        }),
        url: Schema.String.annotate({
          description:
            'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
