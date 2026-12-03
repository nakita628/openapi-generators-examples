import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetAllStreamTagsResponseSchema } from '../components'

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

export const tagsHandler = new Hono().get(
  '/tags/streams',
  describeRoute({
    summary:
      'Gets the list of all stream tags that Twitch defines. You can also filter the list by one or more tag IDs.',
    description:
      '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response.\n\nGets a list of all stream tags that Twitch defines. The broadcaster may apply any of these to their channel except automatic tags. For an online list of the possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    tags: ['Tags'],
    externalDocs: {
      description: 'Get All Stream Tags',
      url: 'https://dev.twitch.tv/docs/api/reference#get-all-stream-tags',
    },
    operationId: 'get-all-stream-tags',
    responses: {
      '200': {
        description: 'Successfully retrieved the list of tags.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetAllStreamTagsResponseSchema)),
            examples: {
              Example: {
                description:
                  "_Request:_\n\nGets the first page of stream tags that Twitch defines.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/tags/streams' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n```bash\n# Twitch CLI example that gets the first page of stream tags.\ntwitch api get /tags/streams\n\n# Twitch CLI example that gets the specified stream tags.\ntwitch api get /tags/streams -q tag_id=39490173-ed5f-4271-96a8-26ab546ee1e9 -q tag_id=233f4789-1ad0-403c-aaf9-7d37a22264e7\n```",
                value: {
                  data: [
                    {
                      tag_id: '621fb5bf-5498-4d8f-b4ac-db4d40d401bf',
                      is_auto: false,
                      localization_names: {
                        'bg-bg': 'Изчистване на 1 кредит',
                        'cs-cz': '1 čistý kredit',
                        'da-dk': '1 credit klaret',
                        'de-de': 'Mit 1 Leben abschließen',
                        'el-gr': '1 μόνο πίστωση',
                        'en-us': '1 Credit Clear',
                      },
                      localization_descriptions: {
                        'bg-bg':
                          'За потоци с акцент върху завършване на аркадна игра с монети, в която не се използва продължаване',
                        'cs-cz':
                          'Pro vysílání s důrazem na plnění mincových arkádových her bez použití pokračování.',
                        'da-dk':
                          'Til streams med vægt på at gennemføre et arkadespil uden at bruge continues',
                        'de-de':
                          'Für Streams mit dem Ziel, ein Coin-op-Arcade-Game mit nur einem Leben abzuschließen.',
                        'el-gr':
                          'Για μεταδόσεις με έμφαση στην ολοκλήρωση παλαιού τύπου ηλεκτρονικών παιχνιδιών που λειτουργούν με κέρμα, χωρίς να χρησιμοποιούν συνέχειες',
                        'en-us':
                          'For streams with an emphasis on completing a coin-op arcade game without using any continues',
                      },
                    },
                  ],
                  pagination: { cursor: 'eyJiI...' },
                },
              },
            },
          },
        },
      },
      '400': {
        description:
          '* The _tag\\_id_ query parameter is empty (for example, `&tag_id=`).\n* The list of tag IDs is too long.',
      },
      '401': {
        description:
          '* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the Client ID in the access token.',
      },
    },
    security: [{ twitch_auth: [] }],
    deprecated: true,
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        tag_id: Type.Optional(Type.Array(Type.String())),
        first: Type.Optional(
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
        after: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
