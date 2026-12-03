import { Elysia, t } from 'elysia'
import { VenueSchema } from '../../components/schemas'
import { VenuesModel } from './model'

export const venues = new Elysia()
  .model({ Venue: VenueSchema })
  .get('/venues', () => { throw new Error('Not implemented') }, {
    response: { 200: VenuesModel.getVenuesResponse200, 400: t.Void() },
    detail: {
      tags: ['venues'],
      summary: 'Arena and venue information',
      description: 'Venues',
      operationId: 'getVenues',
    },
  })
