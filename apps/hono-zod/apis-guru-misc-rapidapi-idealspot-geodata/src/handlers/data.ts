import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dataHandler = new Hono()
  .get(
    '/data/insights',
    sValidator('header', z.object({ 'x-rapidapi-key': z.string(), 'x-rapidapi-host': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:',
    sValidator('param', z.object({ 'insight_id:': z.string() })),
    sValidator('header', z.object({ 'x-rapidapi-key': z.string(), 'x-rapidapi-host': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:/query',
    sValidator('param', z.object({ 'insight_id:': z.string() })),
    sValidator('query', z.object({ version: z.string(), 'location[]': z.string() })),
    sValidator('header', z.object({ 'x-rapidapi-key': z.string(), 'x-rapidapi-host': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
