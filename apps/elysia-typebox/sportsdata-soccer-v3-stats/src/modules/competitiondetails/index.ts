import { Elysia } from 'elysia'
import {
  CompetitionDetailSchema,
  GameSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  PlayoffAggregateScoreSchema,
  RoundSchema,
  SeasonSchema,
  StandingSchema,
  TeamDetailSchema,
  TeamSeasonSchema,
} from '../../components/schemas'
import { CompetitiondetailsModel } from './model'

export const competitiondetails = new Elysia()
  .model({
    CompetitionDetail: CompetitionDetailSchema,
    Game: GameSchema,
    Player: PlayerSchema,
    PlayerSeason: PlayerSeasonSchema,
    PlayoffAggregateScore: PlayoffAggregateScoreSchema,
    Round: RoundSchema,
    Season: SeasonSchema,
    Standing: StandingSchema,
    TeamDetail: TeamDetailSchema,
    TeamSeason: TeamSeasonSchema,
  })
  .get('/:format/CompetitionDetails/:competition', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompetitiondetailsModel.CompetitionFixturesLeagueDetailsParams,
    response: { 200: 'CompetitionDetail' },
    detail: {
      tags: [],
      summary: 'Competition Fixtures (League Details)',
      operationId: 'CompetitionFixturesLeagueDetails',
    },
  })
