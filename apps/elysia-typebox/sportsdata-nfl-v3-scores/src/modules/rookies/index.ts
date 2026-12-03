import { Elysia } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { RookiesModel } from './model'

export const rookies = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/:format/Rookies/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: RookiesModel.PlayerDetailsByRookieDraftYearParams,
    response: { 200: RookiesModel.PlayerDetailsByRookieDraftYearResponse200 },
    detail: {
      tags: [],
      summary: 'Player Details by Rookie Draft Year',
      operationId: 'PlayerDetailsByRookieDraftYear',
    },
  })
