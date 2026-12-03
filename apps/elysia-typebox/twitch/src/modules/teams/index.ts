import { Elysia, t } from 'elysia'
import {
  ChannelTeamSchema,
  GetChannelTeamsResponseSchema,
  GetTeamsResponseSchema,
  TeamSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    ChannelTeam: ChannelTeamSchema,
    GetChannelTeamsResponse: GetChannelTeamsResponseSchema,
    GetTeamsResponse: GetTeamsResponseSchema,
    Team: TeamSchema,
  })
  .get('/teams/channel', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.getChannelTeamsQuery,
    response: { 200: 'GetChannelTeamsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: 'Gets the list of Twitch teams that the broadcaster is a member of.',
      description:
        'Gets the list of Twitch teams that the broadcaster is a member of.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-channel-teams',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.getTeamsQuery,
    response: { 200: 'GetTeamsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: 'Gets information about the specified Twitch team.',
      description:
        'Gets information about the specified Twitch team. [Read More](https://help.twitch.tv/s/article/twitch-teams)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-teams',
      security: [{ twitch_auth: [] }],
    },
  })
