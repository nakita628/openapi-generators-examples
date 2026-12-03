import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QuotaConfigSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas', (c) => { throw new Error('Not implemented') })
  .put(
    '/quotas',
    sValidator('query', z.object({ wait: z.stringbool().default(false).exactOptional() })),
    sValidator('json', QuotaConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
