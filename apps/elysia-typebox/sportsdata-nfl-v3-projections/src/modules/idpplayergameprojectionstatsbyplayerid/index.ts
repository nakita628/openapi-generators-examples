import { Elysia } from 'elysia'
import { PlayerGameProjectionSchema, ScoringDetailSchema } from '../../components/schemas'
import { IdpplayergameprojectionstatsbyplayeridModel } from './model'

export const idpplayergameprojectionstatsbyplayerid = new Elysia()
  .model({ PlayerGameProjection: PlayerGameProjectionSchema, ScoringDetail: ScoringDetailSchema })
  .get(
    '/:format/IdpPlayerGameProjectionStatsByPlayerID/:season/:week/:playerid',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        IdpplayergameprojectionstatsbyplayeridModel.IdpProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalariesParams,
      response: { 200: 'PlayerGameProjection' },
      detail: {
        tags: [],
        summary: 'IDP Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
        operationId: 'IdpProjectedPlayerGameStatsByPlayerWInjuriesLineupsDfsSalaries',
      },
    },
  )
