import { Elysia } from 'elysia'
import { PlayerInfoSchema } from '../../components/schemas'
import { AllstarsModel } from './model'

export const allstars = new Elysia()
  .model({ PlayerInfo: PlayerInfoSchema })
  .get('/:format/AllStars/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: AllstarsModel.AllStarsParams,
    response: { 200: AllstarsModel.AllStarsResponse200 },
    detail: { tags: [], summary: 'All-Stars', operationId: 'AllStars' },
  })
