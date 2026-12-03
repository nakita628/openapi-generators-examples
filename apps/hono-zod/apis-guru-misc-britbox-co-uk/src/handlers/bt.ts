import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ItvAssignBtTokenRequestSchema } from '../components'

export const btHandler = new Hono()
  .get(
    '/bt/plan/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('query', z.object({ lang: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bt/plans', sValidator('query', z.object({ lang: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/bt/token/assign',
    sValidator('query', z.object({ lang: z.string().exactOptional() })),
    sValidator('json', ItvAssignBtTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bt/token/validate',
    sValidator(
      'query',
      z.object({
        id: z.string(),
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
