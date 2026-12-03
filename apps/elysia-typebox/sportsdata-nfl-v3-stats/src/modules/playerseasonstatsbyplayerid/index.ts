import { Elysia } from 'elysia'
import { PlayerSeasonSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayerseasonstatsbyplayeridModel } from './model'

export const playerseasonstatsbyplayerid = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerSeasonStatsByPlayerID/:season/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatsbyplayeridModel.PlayerSeasonStatsByPlayerParams,
    response: { 200: PlayerseasonstatsbyplayeridModel.PlayerSeasonStatsByPlayerResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Stats by Player',
      operationId: 'PlayerSeasonStatsByPlayer',
    },
  })
