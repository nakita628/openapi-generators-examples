import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const countryHandler = new Hono()
  .get(
    '/country',
    sValidator(
      'query',
      v.object({ name: v.string(), format: v.optional(v.picklist(['json', 'xml']), 'json') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/all',
    sValidator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/code',
    sValidator(
      'query',
      v.object({ code: v.string(), format: v.optional(v.picklist(['json', 'xml']), 'json') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
