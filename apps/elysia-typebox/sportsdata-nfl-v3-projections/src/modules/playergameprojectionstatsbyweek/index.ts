import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbyweekModel } from './model'

export const playergameprojectionstatsbyweek = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameProjectionStatsByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PlayergameprojectionstatsbyweekModel.ProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesParams,
    response: {
      200: PlayergameprojectionstatsbyweekModel.ProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
      operationId: 'ProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalaries',
    },
  })
