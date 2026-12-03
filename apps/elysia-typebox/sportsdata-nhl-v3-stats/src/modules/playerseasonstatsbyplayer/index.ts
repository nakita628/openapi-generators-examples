import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonstatsbyplayerModel } from './model'

export const playerseasonstatsbyplayer = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonStatsByPlayer/:season/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatsbyplayerModel.PlayerSeasonStatsByPlayerParams,
    response: { 200: 'PlayerSeason' },
    detail: {
      tags: [],
      summary: 'Player Season Stats By Player',
      operationId: 'PlayerSeasonStatsByPlayer',
    },
  })
