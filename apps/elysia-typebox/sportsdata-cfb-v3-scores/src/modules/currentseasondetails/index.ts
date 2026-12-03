import { Elysia } from 'elysia'
import { SeasonSchema } from '../../components/schemas'
import { CurrentseasondetailsModel } from './model'

export const currentseasondetails = new Elysia()
  .model({ Season: SeasonSchema })
  .get('/:format/CurrentSeasonDetails', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurrentseasondetailsModel.CurrentSeasonDetailsParams,
    response: { 200: 'Season' },
    detail: { tags: [], summary: 'Current Season Details', operationId: 'CurrentSeasonDetails' },
  })
