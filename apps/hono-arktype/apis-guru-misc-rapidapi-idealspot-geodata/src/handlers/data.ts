import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dataHandler = new Hono()
  .get(
    '/data/insights',
    sValidator('header', type({ 'x-rapidapi-key': 'string', 'x-rapidapi-host': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:',
    sValidator('param', type({ 'insight_id:': 'string' })),
    sValidator('header', type({ 'x-rapidapi-key': 'string', 'x-rapidapi-host': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:/query',
    sValidator('param', type({ 'insight_id:': 'string' })),
    sValidator('query', type({ version: 'string', 'location[]': 'string' })),
    sValidator('header', type({ 'x-rapidapi-key': 'string', 'x-rapidapi-host': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
