import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminEmojiListHandler = new Hono().get(
  '/admin.emoji.list',
  describeRoute({
    description: 'List emoji for an Enterprise Grid organization.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.emoji.list',
    },
    operationId: 'admin_emoji_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  cache_ts: '1575283387.000000',
                  categories: [
                    {
                      emoji_names: ['grinning', 'grin', 'joy', 'etc etc ...'],
                      name: 'Smileys & People',
                    },
                  ],
                  categories_version: '5',
                  emoji: {
                    black_square: 'alias:black_large_square',
                    bowtie: 'https://emoji.slack-edge.com/T9TK3CUKW/bowtie/f3ec6f2bb0.png',
                    cubimal_chick:
                      'https://emoji.slack-edge.com/T9TK3CUKW/cubimal_chick/85961c43d7.png',
                    dusty_stick:
                      'https://emoji.slack-edge.com/T9TK3CUKW/dusty_stick/6177a62312.png',
                    glitch_crab:
                      'https://emoji.slack-edge.com/T9TK3CUKW/glitch_crab/db049f1f9c.png',
                    piggy: 'https://emoji.slack-edge.com/T9TK3CUKW/piggy/b7762ee8cd.png',
                    pride: 'https://emoji.slack-edge.com/T9TK3CUKW/pride/56b1bd3388.png',
                    shipit: 'alias:squirrel',
                    simple_smile: {
                      apple:
                        'https://a.slack-edge.com/80588/img/emoji_2017_12_06/apple/simple_smile.png',
                      google:
                        'https://a.slack-edge.com/80588/img/emoji_2017_12_06/google/simple_smile.png',
                    },
                    slack: 'https://emoji.slack-edge.com/T9TK3CUKW/slack/7d462d2443.png',
                    slack_call: 'https://emoji.slack-edge.com/T9TK3CUKW/slack_call/b81fffd6dd.png',
                    squirrel: 'https://emoji.slack-edge.com/T9TK3CUKW/squirrel/465f40c0e0.png',
                    thumbsup_all:
                      'https://emoji.slack-edge.com/T9TK3CUKW/thumbsup_all/50096a1020.gif',
                    white_square: 'alias:white_large_square',
                  },
                  ok: true,
                },
              },
            },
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
    security: [{ slackAuth: ['admin.teams:read'] }],
    tags: ['admin.emoji', 'admin'],
  }),
  validator(
    'query',
    type({
      token: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
