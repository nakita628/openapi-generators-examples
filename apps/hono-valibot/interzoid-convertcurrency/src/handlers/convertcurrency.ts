import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const convertcurrencyHandler = new Hono().get(
  '/convertcurrency',
  sValidator(
    'query',
    v.object({ license: v.string(), from: v.string(), to: v.string(), amount: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
