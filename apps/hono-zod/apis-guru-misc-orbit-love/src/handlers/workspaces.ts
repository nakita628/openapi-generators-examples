import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .get(
    '/workspaces/:workspace_slug',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator('query', z.object({ include_orbit_level_counts: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
