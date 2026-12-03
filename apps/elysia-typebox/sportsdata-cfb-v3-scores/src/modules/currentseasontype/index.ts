import { Elysia } from 'elysia'
import { CurrentseasontypeModel } from './model'

export const currentseasontype = new Elysia().get(
  '/:format/CurrentSeasonType',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: CurrentseasontypeModel.CurrentSeasontypeParams,
    response: { 200: CurrentseasontypeModel.CurrentSeasontypeResponse200 },
    detail: { tags: [], summary: 'Current SeasonType', operationId: 'CurrentSeasontype' },
  },
)
