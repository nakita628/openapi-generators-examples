import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    describeRoute({
      operationId: 'get_ontology_terms_shared_ancestor',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns the ancestor ontology terms shared by two ontology terms',
      tags: ['ontology'],
    }),
    validator('param', z.object({ subject: z.string(), object: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'get_ontology_term_subgraph',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology term',
      tags: ['ontology'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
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
  .get(
    '/ontology/term/:id/subsets',
    describeRoute({
      operationId: 'get_ontology_term_subsets',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns subsets (slims) associated to an ontology term',
      tags: ['ontology'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
