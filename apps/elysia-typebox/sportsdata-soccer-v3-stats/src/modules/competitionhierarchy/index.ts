import { Elysia } from 'elysia'
import {
  AreaSchema,
  CompetitionSchema,
  GameSchema,
  PlayerSeasonSchema,
  PlayoffAggregateScoreSchema,
  RoundSchema,
  SeasonSchema,
  StandingSchema,
  TeamSeasonSchema,
} from '../../components/schemas'
import { CompetitionhierarchyModel } from './model'

export const competitionhierarchy = new Elysia()
  .model({
    Area: AreaSchema,
    Competition: CompetitionSchema,
    Game: GameSchema,
    PlayerSeason: PlayerSeasonSchema,
    PlayoffAggregateScore: PlayoffAggregateScoreSchema,
    Round: RoundSchema,
    Season: SeasonSchema,
    Standing: StandingSchema,
    TeamSeason: TeamSeasonSchema,
  })
  .get('/:format/CompetitionHierarchy', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompetitionhierarchyModel.CompetitionHierarchyLeagueHierarchyParams,
    response: { 200: CompetitionhierarchyModel.CompetitionHierarchyLeagueHierarchyResponse200 },
    detail: {
      tags: [],
      summary: 'Competition Hierarchy (League Hierarchy)',
      operationId: 'CompetitionHierarchyLeagueHierarchy',
    },
  })
