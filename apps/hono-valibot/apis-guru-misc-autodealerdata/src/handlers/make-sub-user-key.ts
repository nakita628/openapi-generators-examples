import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EndpointListSchema } from '../components'

export const makeSubUserKeyHandler = new Hono().post(
  '/makeSubUserKey',
  sValidator(
    'query',
    v.object({
      apiID: v.string(),
      apiKey: v.string(),
      siteName: v.optional(v.string(), 'localhost'),
    }),
  ),
  sValidator('json', EndpointListSchema),
  (c) => { throw new Error('Not implemented') },
)
