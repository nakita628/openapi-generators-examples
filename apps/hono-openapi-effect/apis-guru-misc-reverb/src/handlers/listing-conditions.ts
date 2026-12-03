import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const listingConditionsHandler = new Hono().get(
  '/listing_conditions',
  describeRoute({
    description: 'List of supported product conditions',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'List of supported product conditions',
    tags: ['listing_conditions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
