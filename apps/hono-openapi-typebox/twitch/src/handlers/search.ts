import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SearchCategoriesResponseSchema, SearchChannelsResponseSchema } from '../components'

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

export const searchHandler = new Hono()
  .get(
    '/search/categories',
    describeRoute({
      summary: 'Gets the games or categories that match the specified query.',
      description:
        'Gets the games or categories that match the specified query.\n\nTo match, the category’s name must contain all parts of the query string. For example, if the query string is 42, the response includes any category name that contains 42 in the title. If the query string is a phrase like _love computer_, the response includes any category name that contains the words love and computer anywhere in the name. The comparison is case insensitive.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Search'],
      externalDocs: {
        description: 'Search Categories',
        url: 'https://dev.twitch.tv/docs/api/reference#search-categories',
      },
      operationId: 'search-categories',
      responses: {
        '200': {
          description:
            'Successfully retrieved the list of category names that matched the specified query string.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchCategoriesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the list of games and categories that contain _fort_ in the name.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/search/categories?query=fort' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        id: '33214',
                        name: 'Fortnite',
                        box_art_url: 'https://static-cdn.jtvnw.net/ttv-boxart/33214-52x72.jpg',
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7IkN' },
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _query_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must contain an app access token or user access token.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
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
  .get(
    '/search/channels',
    describeRoute({
      summary:
        'Gets the channels that match the specified query and have streamed content within the past 6 months.',
      description:
        'Gets the channels that match the specified query and have streamed content within the past 6 months.\n\nThe fields that the API uses for comparison depends on the value that the _live\\_only_ query parameter is set to. If _live\\_only_ is **false**, the API matches on the broadcaster’s login name. However, if _live\\_only_ is **true**, the API matches on the broadcaster’s name and category name.\n\nTo match, the beginning of the broadcaster’s name or category must match the query string. The comparison is case insensitive. If the query string is angel\\_of\\_death, it matches all names that begin with angel\\_of\\_death. However, if the query string is a phrase like _angel of death_, it matches to names starting with angelofdeath or names starting with angel\\_of\\_death.\n\nBy default, the results include both live and offline channels. To get only live channels set the _live\\_only_ query parameter to **true**.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Search'],
      externalDocs: {
        description: 'Search Channels',
        url: 'https://dev.twitch.tv/docs/api/reference#search-channels',
      },
      operationId: 'search-channels',
      responses: {
        '200': {
          description:
            'Successfully retrieved the list of category names that matched the specified query string.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchChannelsResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets the list of live and offline channels where the broadcaster’s name contains _twitchdev_.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/search/channels?query=twitchdev' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_language: 'en',
                        broadcaster_login: 'twitchdev',
                        display_name: 'TwitchDev',
                        game_id: '1469308723',
                        game_name: 'Software and Game Development',
                        id: '141981764',
                        is_live: false,
                        tag_ids: [],
                        tags: [
                          'WebDevelopment',
                          'GameDevelopment',
                          'SoftwareDevelopment',
                          'English',
                        ],
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/8a6381c7-d0c0-4576-b179-38bd5ce1d6af-profile_image-300x300.png',
                        title: 'Standard Output',
                        started_at: '',
                      },
                    ],
                    pagination: { cursor: 'Mg==' },
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGets the list of live channels where the broadcaster’s name or category name contains _a\\_seagull_.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/search/channels?query=a_seagull&live_only=true' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        broadcaster_language: 'en',
                        broadcaster_login: 'a_seagull',
                        display_name: 'A_Seagull',
                        game_id: '506442',
                        game_name: 'DOOM Eternal',
                        id: '19070311',
                        is_live: true,
                        tag_ids: [],
                        tags: ['English'],
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/a_seagull-profile_image-4d2d235688c7dc66-300x300.png',
                        title: 'a_seagull',
                        started_at: '2020-03-18T17:56:00Z',
                      },
                    ],
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _query_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must contain an app access token or user access token.\n* The access token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          live_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
