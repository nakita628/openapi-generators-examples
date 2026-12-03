import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const repositoriesHandler = new Hono().post(
  '/repositories',
  sValidator(
    'query',
    z.object({
      repository: z.string(),
      autosubscribe: z.stringbool().exactOptional(),
      dryrun: z.stringbool().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
