import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const graphHandler = new Hono()
  .get(
    '/graph/edges/from/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'direction?': "'INCOMING' | 'OUTGOING' | 'BOTH'",
        'relationship_type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'entail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'graph?': "'data' | 'ontology'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/graph/node/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
