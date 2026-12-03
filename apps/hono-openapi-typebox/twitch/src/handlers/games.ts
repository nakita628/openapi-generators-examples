import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetTopGamesResponseSchema, GetGamesResponseSchema } from '../components'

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

export const gamesHandler = new Hono()
  .get(
    '/games/top',
    describeRoute({
      summary: 'Gets information about all broadcasts on Twitch.',
      description:
        'Gets information about all broadcasts on Twitch.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Games'],
      externalDocs: {
        description: 'Get Top Games',
        url: 'https://dev.twitch.tv/docs/api/reference#get-top-games',
      },
      operationId: 'get-top-games',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of broadcasts.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTopGamesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/games/top' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '493057',
                        name: 'PUBG: BATTLEGROUNDS',
                        box_art_url:
                          'https://static-cdn.jtvnw.net/ttv-boxart/493057-{width}x{height}.jpg',
                        igdb_id: '27789',
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6MjB9fQ==' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The value in the _first_ query parameter is not valid.\n* The cursor in the _after_ or _before_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          before: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games',
    describeRoute({
      summary: 'Gets information about specified games.',
      description:
        'Gets information about specified categories or games.\n\nYou may get up to 100 categories or games by specifying their ID or name. You may specify all IDs, all names, or a combination of IDs and names. If you specify a combination of IDs and names, the total number of IDs and names must not exceed 100.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Games'],
      externalDocs: {
        description: 'Get Games',
        url: 'https://dev.twitch.tv/docs/api/reference#get-games',
      },
      operationId: 'get-games',
      responses: {
        '200': {
          description: 'Successfully retrieved the specified games.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetGamesResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/games?id=33214' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '33214',
                        name: 'Fortnite',
                        box_art_url:
                          'https://static-cdn.jtvnw.net/ttv-boxart/33214-{width}x{height}.jpg',
                        igdb_id: '1905',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The request must specify the _id_ or _name_ or _igdb\\_id_ query parameter.\n* The combined number of game IDs (_id_ and _igdb\\_id_) and game names that you specify in the request must not exceed 100.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String())),
          name: Type.Optional(Type.Array(Type.String())),
          igdb_id: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
