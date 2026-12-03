import { Elysia } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'
import { PlayerseasonstatsModel } from './model'

export const playerseasonstats = new Elysia()
  .model({ PlayerSeason: PlayerSeasonSchema })
  .get('/:format/PlayerSeasonStats/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayerseasonstatsModel.PlayerSeasonStatsWWorldGolfRankingsParams,
    response: { 200: PlayerseasonstatsModel.PlayerSeasonStatsWWorldGolfRankingsResponse200 },
    detail: {
      tags: [],
      summary: 'Player Season Stats (w/ World Golf Rankings)',
      operationId: 'PlayerSeasonStatsWWorldGolfRankings',
    },
  })
