import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .get(
    '/workspaces/:workspace_slug',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator(
      'query',
      type({
        'include_orbit_level_counts?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
