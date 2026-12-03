import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    describeRoute({
      operationId: 'get_ontology_terms_shared_ancestor',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns the ancestor ontology terms shared by two ontology terms',
      tags: ['ontology'],
    }),
    validator('param', type({ subject: 'string', object: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/subset/:id',
    describeRoute({
      operationId: 'get_ontology_subset',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns meta data of an ontology subset (slim)',
      tags: ['ontology'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id',
    describeRoute({
      operationId: 'get_ontology_term',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns meta data of an ontology term',
      tags: ['ontology'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id/graph',
    describeRoute({
      operationId: 'get_ontology_term_graph',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns graph of an ontology term',
      tags: ['ontology'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'get_ontology_term_subgraph',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology term',
      tags: ['ontology'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .get(
    '/ontology/term/:id/subsets',
    describeRoute({
      operationId: 'get_ontology_term_subsets',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns subsets (slims) associated to an ontology term',
      tags: ['ontology'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
