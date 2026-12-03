import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const graphHandler = new Hono()
  .get(
    '/graph/edges/from/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        direction: z.enum(['INCOMING', 'OUTGOING', 'BOTH']).default('BOTH').exactOptional(),
        relationship_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        entail: z.stringbool().default(false).exactOptional(),
        graph: z.enum(['data', 'ontology']).default('data').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/graph/node/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
