import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const migrationExchangeHandler = new Hono().get(
  '/migration.exchange',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      users: z.string(),
      team_id: z.string().exactOptional(),
      to_old: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
