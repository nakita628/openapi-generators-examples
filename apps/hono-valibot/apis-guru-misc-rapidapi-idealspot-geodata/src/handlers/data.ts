import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dataHandler = new Hono()
  .get(
    '/data/insights',
    sValidator('header', v.object({ 'x-rapidapi-key': v.string(), 'x-rapidapi-host': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:',
    sValidator('param', v.object({ 'insight_id:': v.string() })),
    sValidator('header', v.object({ 'x-rapidapi-key': v.string(), 'x-rapidapi-host': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:/query',
    sValidator('param', v.object({ 'insight_id:': v.string() })),
    sValidator('query', v.object({ version: v.string(), 'location[]': v.string() })),
    sValidator('header', v.object({ 'x-rapidapi-key': v.string(), 'x-rapidapi-host': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
