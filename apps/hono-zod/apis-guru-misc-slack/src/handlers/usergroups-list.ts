import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usergroupsListHandler = new Hono().get(
  '/usergroups.list',
  sValidator(
    'query',
    z.object({
      include_users: z.stringbool().exactOptional(),
      token: z.string(),
      include_count: z.stringbool().exactOptional(),
      include_disabled: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
