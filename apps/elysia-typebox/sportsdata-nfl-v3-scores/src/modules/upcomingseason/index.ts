import { Elysia } from 'elysia'
import { UpcomingseasonModel } from './model'

export const upcomingseason = new Elysia().get('/:format/UpcomingSeason', ({ params }) => { throw new Error('Not implemented') }, {
  params: UpcomingseasonModel.SeasonUpcomingParams,
  response: { 200: UpcomingseasonModel.SeasonUpcomingResponse200 },
  detail: {
    tags: [],
    summary: 'Season Upcoming',
    description:
      'Year of the current NFL season, if we are in the mid-season. If we are in the off-season, then year of the next upcoming season. This value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    operationId: 'SeasonUpcoming',
  },
})
