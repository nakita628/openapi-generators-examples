import { Elysia } from 'elysia'
import {
  CompetitionDetailSchema,
  GameSchema,
  PlayerSchema,
  RoundSchema,
  SeasonSchema,
  TeamDetailSchema,
} from '../../components/schemas'
import { CompetitiondetailsModel } from './model'

export const competitiondetails = new Elysia()
  .model({
    CompetitionDetail: CompetitionDetailSchema,
    Game: GameSchema,
    Player: PlayerSchema,
    Round: RoundSchema,
    Season: SeasonSchema,
    TeamDetail: TeamDetailSchema,
  })
  .get('/:format/CompetitionDetails/:competitionid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompetitiondetailsModel.CompetitionFixturesLeagueDetailsParams,
    response: { 200: 'CompetitionDetail' },
    detail: {
      tags: [],
      summary: 'Competition Fixtures (League Details)',
      description: 'Competition Fixtures (League Details)',
      operationId: 'CompetitionFixturesLeagueDetails',
    },
  })
