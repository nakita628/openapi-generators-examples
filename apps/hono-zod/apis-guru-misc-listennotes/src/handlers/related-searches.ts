import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const relatedSearchesHandler = new Hono().get(
  '/related_searches',
  sValidator('query', z.object({ q: z.string().meta({ examples: ['evergrande'] }) })),
  sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
