import { Elysia } from 'elysia'
import {
  DfsSlateSchema,
  DfsSlateGameSchema,
  DfsSlatePlayerSchema,
  GameSchema,
  PlayoffAggregateScoreSchema,
} from '../../components/schemas'
import { UpcomingdfsslatesbycompetitionModel } from './model'

export const upcomingdfsslatesbycompetition = new Elysia()
  .model({
    DfsSlate: DfsSlateSchema,
    DfsSlateGame: DfsSlateGameSchema,
    DfsSlatePlayer: DfsSlatePlayerSchema,
    Game: GameSchema,
    PlayoffAggregateScore: PlayoffAggregateScoreSchema,
  })
  .get('/:format/UpcomingDfsSlatesByCompetition/:competitionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UpcomingdfsslatesbycompetitionModel.UpcomingDfsSlatesByCompetitionParams,
    response: {
      200: UpcomingdfsslatesbycompetitionModel.UpcomingDfsSlatesByCompetitionResponse200,
    },
    detail: {
      tags: [],
      summary: 'Upcoming Dfs Slates By Competition',
      operationId: 'UpcomingDfsSlatesByCompetition',
    },
  })
