import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .get(
    '/workspaces/:workspace_slug',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_orbit_level_counts: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
