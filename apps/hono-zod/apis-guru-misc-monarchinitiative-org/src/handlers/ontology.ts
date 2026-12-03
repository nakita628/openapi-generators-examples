import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    sValidator('param', z.object({ subject: z.string(), object: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/subset/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ontology/term/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ontology/term/:id/graph',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        graph_type: z
          .enum([
            'topology_graph',
            'regulates_transitivity_graph',
            'neighborhood_graph',
            'neighborhood_limited_graph',
          ])
          .default('topology_graph')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id/subgraph',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        cnode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_ancestors: z.stringbool().default(true).exactOptional(),
        include_descendants: z.stringbool().exactOptional(),
        relation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['subClassOf', 'BFO:0000050'])
          .exactOptional(),
        include_meta: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/term/:id/subsets', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
