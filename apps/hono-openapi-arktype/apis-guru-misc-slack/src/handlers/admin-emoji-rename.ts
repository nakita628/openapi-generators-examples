import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminEmojiRenameHandler = new Hono().post(
  '/admin.emoji.rename',
  describeRoute({
    description: 'Rename an emoji.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.emoji.rename',
    },
    operationId: 'admin_emoji_rename',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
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
    type({
      name: type('string').describe(
        'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
      ),
      new_name: type('string').describe('The new name of the emoji.'),
      token: type('string').describe('Authentication token. Requires scope: `admin.teams:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
