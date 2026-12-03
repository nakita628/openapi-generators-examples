import { Elysia } from 'elysia'
import { CurrentseasonModel } from './model'

export const currentseason = new Elysia().get('/:format/CurrentSeason', ({ params }) => { throw new Error('Not implemented') }, {
  params: CurrentseasonModel.SeasonCurrentParams,
  response: { 200: CurrentseasonModel.SeasonCurrentResponse200 },
  detail: {
    tags: [],
    summary: 'Season Current',
    description:
      'Year of the current NFL season. This value changes at the start of the new NFL league year. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    operationId: 'SeasonCurrent',
  },
})
