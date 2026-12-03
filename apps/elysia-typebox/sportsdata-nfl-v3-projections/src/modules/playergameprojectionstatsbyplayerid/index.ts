import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { PlayergameprojectionstatsbyplayeridModel } from './model'

export const playergameprojectionstatsbyplayerid = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/PlayerGameProjectionStatsByPlayerID/:season/:week/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PlayergameprojectionstatsbyplayeridModel.ProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalariesParams,
    response: { 200: 'PlayerGameProjection' },
    detail: {
      tags: [],
      summary: 'Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
      operationId: 'ProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalaries',
    },
  })
