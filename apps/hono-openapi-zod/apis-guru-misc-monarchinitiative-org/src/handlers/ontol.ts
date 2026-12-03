import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const ontolHandler = new Hono()
  .get(
    '/ontol/identifier/',
    describeRoute({
      operationId: 'get_ontol_identifier_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Fetches a map from CURIEs/IDs to labels',
      tags: ['ontol/identifier'],
    }),
    validator(
      'query',
      z.object({
        label: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ontol/identifier/',
    describeRoute({
      description:
        "Takes 'label' list argument either as a querystring argument or as a key\nin the POST body when content-type is application/json.",
      operationId: 'post_ontol_identifier_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Fetches a map from CURIEs/IDs to labels',
      tags: ['ontol/identifier'],
    }),
    validator(
      'query',
      z.object({
        label: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontol/information_content/:subject_category/:object_category/:subject_taxon',
    describeRoute({
      description:
        '```\nIC = -log2( freq(t) / popSize )\n```\n\nHere the frequency and population is calculated for a particular dataset:\ne.g. all human disease-phenotype associations',
      operationId: 'get_information_content_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns information content (IC) for a set of relevant ontology classes',
      tags: ['ontol'],
    }),
    validator(
      'param',
      z.object({
        subject_category: z.string(),
        object_category: z.string(),
        subject_taxon: z.string(),
      }),
    ),
    validator('query', z.object({ evidence: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontol/labeler/',
    describeRoute({
      operationId: 'get_ontol_labeler_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Fetches a map from CURIEs/IDs to labels',
      tags: ['ontol/labeler'],
    }),
    validator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontol/subgraph/:ontology/:node',
    describeRoute({
      operationId: 'get_extract_ontology_subgraph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology',
      tags: ['ontol'],
    }),
    validator('param', z.object({ node: z.string(), ontology: z.string() })),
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
  .post(
    '/ontol/subgraph/:ontology/:node',
    describeRoute({
      operationId: 'post_extract_ontology_subgraph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology',
      tags: ['ontol'],
    }),
    validator('param', z.object({ node: z.string(), ontology: z.string() })),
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
