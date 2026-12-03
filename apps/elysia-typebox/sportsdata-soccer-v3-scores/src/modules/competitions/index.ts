import { Elysia } from 'elysia'
import {
  CompetitionSchema,
  GameSchema,
  PlayerSeasonSchema,
  PlayoffAggregateScoreSchema,
  RoundSchema,
  SeasonSchema,
  StandingSchema,
  TeamSeasonSchema,
} from '../../components/schemas'
import { CompetitionsModel } from './model'

export const competitions = new Elysia()
  .model({
    Competition: CompetitionSchema,
    Game: GameSchema,
    PlayerSeason: PlayerSeasonSchema,
    PlayoffAggregateScore: PlayoffAggregateScoreSchema,
    Round: RoundSchema,
    Season: SeasonSchema,
    Standing: StandingSchema,
    TeamSeason: TeamSeasonSchema,
  })
  .get('/:format/Competitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompetitionsModel.CompetitionsLeaguesParams,
    response: { 200: CompetitionsModel.CompetitionsLeaguesResponse200 },
    detail: { tags: [], summary: 'Competitions (Leagues)', operationId: 'CompetitionsLeagues' },
  })
