import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const proxyHandler = new Hono().get(
  '/proxy',
  sValidator(
    'query',
    v.partial(
      v.object({
        Token: v.string(),
        Address: v.string(),
        Port: v.string(),
        Protocol: v.string(),
        AccessType: v.string(),
        ResponseTime: v.string(),
        IsSsl: v.string(),
        Uptime: v.string(),
        Country: v.string(),
        Continent: v.string(),
        Timezone: v.string(),
        LastTested: v.string(),
      }),
    ),
  ),
  sValidator(
    'header',
    v.object({ correlation_id: v.optional(v.string(), 'd85ab6a3-51a9-4359-b9d3-41f5dffb366e') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
