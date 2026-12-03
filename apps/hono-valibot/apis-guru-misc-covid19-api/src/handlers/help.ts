import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const helpHandler = new Hono().get(
  '/help/countries',
  sValidator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
