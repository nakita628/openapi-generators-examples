import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  sValidator('param', type({ facets: 'string | null' })),
  sValidator(
    'query',
    type({
      'query?': 'string',
      'locale?': 'string | null',
      'hideUnavailableItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
