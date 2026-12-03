import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonstatssplitbyteamModel } from './model'

export const playerseasonstatssplitbyteam = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonStatsSplitByTeam/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatssplitbyteamModel.PlayerSeasonStatsSplitByTeamParams,
    response: { 200: PlayerseasonstatssplitbyteamModel.PlayerSeasonStatsSplitByTeamResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Stats Split By Team',
      operationId: 'PlayerSeasonStatsSplitByTeam',
    },
  })
