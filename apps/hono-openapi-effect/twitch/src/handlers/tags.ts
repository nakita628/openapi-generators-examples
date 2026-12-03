import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { GetAllStreamTagsResponseSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(GetAllStreamTagsResponseSchema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        tag_id: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        first: Schema.optionalKey(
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
            .check(Schema.isInt32()),
        ),
        after: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
