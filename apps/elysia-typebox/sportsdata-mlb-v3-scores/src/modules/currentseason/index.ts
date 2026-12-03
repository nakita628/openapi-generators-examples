import { Elysia } from 'elysia'
import { SeasonSchema } from '../../components/schemas'
import { CurrentseasonModel } from './model'

export const currentseason = new Elysia()
  .model({ Season: SeasonSchema })
  .get('/:format/CurrentSeason', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurrentseasonModel.CurrentSeasonParams,
    response: { 200: 'Season' },
    detail: { tags: [], summary: 'Current Season', operationId: 'CurrentSeason' },
  })
