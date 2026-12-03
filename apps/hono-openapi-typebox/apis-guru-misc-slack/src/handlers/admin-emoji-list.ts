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
    security: [{ slackAuth: ['admin.teams:read'] }],
    tags: ['admin.emoji', 'admin'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        cursor: Type.Optional(Type.String()),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
