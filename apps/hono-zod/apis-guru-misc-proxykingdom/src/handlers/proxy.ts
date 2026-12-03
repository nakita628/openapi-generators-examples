import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const proxyHandler = new Hono().get(
  '/proxy',
  sValidator(
    'query',
    z.object({
      Token: z.string().exactOptional(),
      Address: z.string().exactOptional(),
      Port: z.string().exactOptional(),
      Protocol: z.string().exactOptional(),
      AccessType: z.string().exactOptional(),
      ResponseTime: z.string().exactOptional(),
      IsSsl: z.string().exactOptional(),
      Uptime: z.string().exactOptional(),
      Country: z.string().exactOptional(),
      Continent: z.string().exactOptional(),
      Timezone: z.string().exactOptional(),
      LastTested: z.string().exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({ correlation_id: z.string().default('d85ab6a3-51a9-4359-b9d3-41f5dffb366e') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
