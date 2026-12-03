import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApiKeyParamSchema } from '../components'

export const phoneNumbersHandler = new Hono().get(
  '/phone_numbers',
  tbValidator('query', Type.Object({ api_key: ApiKeyParamSchema, query: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
