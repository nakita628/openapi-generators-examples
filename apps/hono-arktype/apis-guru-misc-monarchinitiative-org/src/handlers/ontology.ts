import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    sValidator('param', type({ subject: 'string', object: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/subset/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ontology/term/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ontology/term/:id/graph',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'graph_type?':
          "'topology_graph' | 'regulates_transitivity_graph' | 'neighborhood_graph' | 'neighborhood_limited_graph'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id/subgraph',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'cnode?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_ancestors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_descendants?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'relation?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_meta?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ontology/term/:id/subsets', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
