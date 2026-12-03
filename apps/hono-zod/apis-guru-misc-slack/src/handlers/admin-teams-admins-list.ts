import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminTeamsAdminsListHandler = new Hono().get(
  '/admin.teams.admins.list',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      team_id: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
