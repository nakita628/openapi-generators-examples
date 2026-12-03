import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    describeRoute({
      operationId: 'get_ontology_terms_shared_ancestor',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns the ancestor ontology terms shared by two ontology terms',
      tags: ['ontology'],
    }),
    validator('param', v.object({ subject: v.string(), object: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'get_ontology_term_subgraph',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology term',
      tags: ['ontology'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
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
  .get(
    '/ontology/term/:id/subsets',
    describeRoute({
      operationId: 'get_ontology_term_subsets',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns subsets (slims) associated to an ontology term',
      tags: ['ontology'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
