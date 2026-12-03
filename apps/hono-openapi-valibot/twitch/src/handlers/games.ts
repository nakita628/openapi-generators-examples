import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetTopGamesResponseSchema, GetGamesResponseSchema } from '../components'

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
              schema: resolver(GetTopGamesResponseSchema),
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
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          after: v.string(),
          before: v.string(),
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
              schema: resolver(GetGamesResponseSchema),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          igdb_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
