import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const featureClassesHandler = new Hono().get(
  '/featureClasses',
  sValidator('query', z.object({ outputFormat: z.enum(['json', 'xml']).default('json') })),
  (c) => { throw new Error('Not implemented') },
)
