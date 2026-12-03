import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QuerySchema } from '../components'

export const queryHandler = new Hono().post(
  '/Query',
  sValidator(
    'header',
    v.object({
      authorization: v.optional(v.string(), 'Auto'),
      'api-version': v.optional(v.string(), 'default'),
    }),
  ),
  sValidator('json', QuerySchema),
  (c) => { throw new Error('Not implemented') },
)
