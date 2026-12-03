import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const repositoriesHandler = new Hono().post(
  '/repositories',
  sValidator(
    'query',
    type({
      repository: 'string',
      'autosubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dryrun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  sValidator('header', type({ 'x-anchore-account?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
