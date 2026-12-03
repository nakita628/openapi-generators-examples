import { Elysia } from 'elysia'
import { CurrentseasonModel } from './model'

export const currentseason = new Elysia().get('/:format/CurrentSeason', ({ params }) => { throw new Error('Not implemented') }, {
  params: CurrentseasonModel.CurrentSeasonParams,
  response: { 200: CurrentseasonModel.CurrentSeasonResponse200 },
  detail: { tags: [], summary: 'Current Season', operationId: 'CurrentSeason' },
})
