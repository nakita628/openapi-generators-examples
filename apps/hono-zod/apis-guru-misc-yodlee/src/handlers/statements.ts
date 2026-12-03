import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statementsHandler = new Hono().get(
  '/statements',
  sValidator(
    'query',
    z.object({
      accountId: z.string().exactOptional(),
      container: z.string().exactOptional(),
      fromDate: z.string().exactOptional(),
      isLatest: z.string().exactOptional(),
      status: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
