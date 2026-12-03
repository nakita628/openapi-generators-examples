import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeyParamSchema, FilterParamSchema } from '../components'

export const umprnHandler = new Hono().get(
  '/umprn/:umprn',
  sValidator('param', z.object({ umprn: z.string() })),
  sValidator(
    'query',
    z.object({
      api_key: ApiKeyParamSchema.exactOptional(),
      filter: FilterParamSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
