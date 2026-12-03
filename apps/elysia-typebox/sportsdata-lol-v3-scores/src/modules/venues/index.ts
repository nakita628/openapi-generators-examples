import { Elysia } from 'elysia'
import { VenueSchema } from '../../components/schemas'
import { VenuesModel } from './model'

export const venues = new Elysia()
  .model({ Venue: VenueSchema })
  .get('/:format/Venues', ({ params }) => { throw new Error('Not implemented') }, {
    params: VenuesModel.VenuesParams,
    response: { 200: VenuesModel.VenuesResponse200 },
    detail: { tags: [], summary: 'Venues', description: 'Venues', operationId: 'Venues' },
  })
