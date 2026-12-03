import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const countriesHandler = new Hono().get(
  '/countries',
  describeRoute({
    description: 'Retrieve a list of country codes with corresponding subregions',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Retrieve a list of country codes with corresponding subregions',
    tags: ['countries'],
  }),
  (c) => { throw new Error('Not implemented') },
)
