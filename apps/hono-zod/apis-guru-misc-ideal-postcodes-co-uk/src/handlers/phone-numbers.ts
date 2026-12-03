import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeyParamSchema } from '../components'

export const phoneNumbersHandler = new Hono().get(
  '/phone_numbers',
  sValidator('query', z.object({ api_key: ApiKeyParamSchema, query: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
