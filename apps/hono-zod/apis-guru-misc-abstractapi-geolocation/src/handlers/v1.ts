import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono().get(
  '/v1/',
  sValidator(
    'query',
    z.object({
      api_key: z.string(),
      ip_address: z
        .string()
        .meta({ examples: ['195.154.25.40'] })
        .exactOptional(),
      fields: z
        .string()
        .meta({ examples: ['country,city,timezone'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
