import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    sValidator('param', v.object({ subject: v.string(), object: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/subset/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ontology/term/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ontology/term/:id/graph',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        graph_type: v.optional(
          v.picklist([
            'topology_graph',
            'regulates_transitivity_graph',
            'neighborhood_graph',
            'neighborhood_limited_graph',
          ]),
          'topology_graph',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id/subgraph',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        cnode: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_ancestors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        include_descendants: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        relation: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ['subClassOf', 'BFO:0000050'],
        ),
        include_meta: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/term/:id/subsets', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
