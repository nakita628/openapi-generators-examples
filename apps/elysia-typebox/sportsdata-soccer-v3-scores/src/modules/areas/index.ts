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
import { AreasModel } from './model'

export const areas = new Elysia()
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
  .get('/:format/Areas', ({ params }) => { throw new Error('Not implemented') }, {
    params: AreasModel.AreasCountriesParams,
    response: { 200: AreasModel.AreasCountriesResponse200 },
    detail: { tags: [], summary: 'Areas (Countries)', operationId: 'AreasCountries' },
  })
