import { Elysia } from 'elysia'
import { DailyFantasyPlayerSchema } from '../../components/schemas'
import { DailyfantasyplayersModel } from './model'

export const dailyfantasyplayers = new Elysia()
  .model({ DailyFantasyPlayer: DailyFantasyPlayerSchema })
  .get('/:format/DailyFantasyPlayers/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: DailyfantasyplayersModel.DailyFantasyPlayersParams,
    response: { 200: DailyfantasyplayersModel.DailyFantasyPlayersResponse200 },
    detail: { tags: [], summary: 'Daily Fantasy Players', operationId: 'DailyFantasyPlayers' },
  })
