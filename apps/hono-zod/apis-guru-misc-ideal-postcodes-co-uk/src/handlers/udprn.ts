import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeyParamSchema, FilterParamSchema } from '../components'

export const udprnHandler = new Hono().get(
  '/udprn/:udprn',
  sValidator('param', z.object({ udprn: z.string() })),
  sValidator(
    'query',
    z.object({
      api_key: ApiKeyParamSchema.exactOptional(),
      filter: FilterParamSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
