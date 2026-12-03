import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

export const pubHandler = new Hono().post(
  '/pub/bundles',
  sValidator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  sValidator('json', CalculatediscountsandtaxesBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
