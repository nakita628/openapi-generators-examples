import { Elysia, t } from 'elysia'
import { ListingConditionsModel } from './model'

export const listingConditions = new Elysia().get('/listing_conditions', () => { throw new Error('Not implemented') }, {
  response: { default: t.Void() },
  detail: {
    tags: ['listing_conditions'],
    summary: 'List of supported product conditions',
    description: 'List of supported product conditions',
    operationId: 'getListing_conditions',
  },
})
