import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeyParamSchema } from '../components'

export const phoneNumbersHandler = new Hono().get(
  '/phone_numbers',
  sValidator('query', v.object({ api_key: ApiKeyParamSchema, query: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
