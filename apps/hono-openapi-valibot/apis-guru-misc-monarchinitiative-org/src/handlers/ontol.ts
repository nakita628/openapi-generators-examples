import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        label: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      v.object({
        label: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      v.object({
        subject_category: v.string(),
        object_category: v.string(),
        subject_taxon: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ evidence: v.string() }))),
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
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
    validator('param', v.object({ node: v.string(), ontology: v.string() })),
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
  .post(
    '/ontol/subgraph/:ontology/:node',
    describeRoute({
      operationId: 'post_extract_ontology_subgraph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology',
      tags: ['ontol'],
    }),
    validator('param', v.object({ node: v.string(), ontology: v.string() })),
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
