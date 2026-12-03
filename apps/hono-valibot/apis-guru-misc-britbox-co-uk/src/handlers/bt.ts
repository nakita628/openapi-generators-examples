import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ItvAssignBtTokenRequestSchema } from '../components'

export const btHandler = new Hono()
  .get(
    '/bt/plan/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bt/plans', sValidator('query', v.partial(v.object({ lang: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/bt/token/assign',
    sValidator('query', v.partial(v.object({ lang: v.string() }))),
    sValidator('json', ItvAssignBtTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bt/token/validate',
    sValidator(
      'query',
      v.object({
        id: v.string(),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
