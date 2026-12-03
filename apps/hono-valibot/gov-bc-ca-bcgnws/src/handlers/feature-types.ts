import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const featureTypesHandler = new Hono().get(
  '/featureTypes',
  sValidator('query', v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
