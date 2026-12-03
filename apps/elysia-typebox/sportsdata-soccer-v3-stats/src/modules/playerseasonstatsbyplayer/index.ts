import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonstatsbyplayerModel } from './model'

export const playerseasonstatsbyplayer = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonStatsByPlayer/:roundid/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatsbyplayerModel.PlayerSeasonStatsByPlayerParams,
    response: { 200: PlayerseasonstatsbyplayerModel.PlayerSeasonStatsByPlayerResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Stats by Player',
      operationId: 'PlayerSeasonStatsByPlayer',
    },
  })
