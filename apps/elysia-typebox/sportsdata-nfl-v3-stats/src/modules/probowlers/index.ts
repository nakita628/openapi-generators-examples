import { Elysia } from 'elysia'
import { PlayerInfoSchema } from '../../components/schemas'
import { ProbowlersModel } from './model'

export const probowlers = new Elysia()
  .model({ PlayerInfo: PlayerInfoSchema })
  .get('/:format/ProBowlers/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProbowlersModel.ProBowlersParams,
    response: { 200: ProbowlersModel.ProBowlersResponse200 },
    detail: { tags: [], summary: 'Pro Bowlers', operationId: 'ProBowlers' },
  })
