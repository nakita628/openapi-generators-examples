import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApiKeyParamSchema, FilterParamSchema } from '../components'

export const umprnHandler = new Hono().get(
  '/umprn/:umprn',
  tbValidator('param', Type.Object({ umprn: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.Optional(ApiKeyParamSchema),
      filter: Type.Optional(FilterParamSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
