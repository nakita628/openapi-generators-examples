import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono().get(
  '/v1/',
  sValidator(
    'query',
    v.object({
      api_key: v.string(),
      ip_address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['195.154.25.40'] }))),
      fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['country,city,timezone'] }))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
