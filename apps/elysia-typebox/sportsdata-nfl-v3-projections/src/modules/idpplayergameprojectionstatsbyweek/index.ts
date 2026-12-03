import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { IdpplayergameprojectionstatsbyweekModel } from './model'

export const idpplayergameprojectionstatsbyweek = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/IdpPlayerGameProjectionStatsByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      IdpplayergameprojectionstatsbyweekModel.IdpProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesParams,
    response: {
      200: IdpplayergameprojectionstatsbyweekModel.IdpProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'IDP Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
      operationId: 'IdpProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalaries',
    },
  })
