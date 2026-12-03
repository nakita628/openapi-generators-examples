import { Hono } from 'hono'

export const listingConditionsHandler = new Hono().get('/listing_conditions', (c) => { throw new Error('Not implemented') })
