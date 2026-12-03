import { Elysia, t } from 'elysia'
import {
  GameSchema,
  GetGamesResponseSchema,
  GetTopGamesResponseSchema,
} from '../../components/schemas'
import { GamesModel } from './model'

export const games = new Elysia()
  .model({
    Game: GameSchema,
    GetGamesResponse: GetGamesResponseSchema,
    GetTopGamesResponse: GetTopGamesResponseSchema,
  })
  .get('/games/top', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.getTopGamesQuery,
    response: { 200: 'GetTopGamesResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Games'],
      summary: 'Gets information about all broadcasts on Twitch.',
      description:
        'Gets information about all broadcasts on Twitch.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-top-games',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/games', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.getGamesQuery,
    response: { 200: 'GetGamesResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Games'],
      summary: 'Gets information about specified games.',
      description:
        'Gets information about specified categories or games.\n\nYou may get up to 100 categories or games by specifying their ID or name. You may specify all IDs, all names, or a combination of IDs and names. If you specify a combination of IDs and names, the total number of IDs and names must not exceed 100.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-games',
      security: [{ twitch_auth: [] }],
    },
  })
