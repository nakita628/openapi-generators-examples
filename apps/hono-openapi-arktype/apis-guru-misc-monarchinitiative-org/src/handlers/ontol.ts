import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({
        label: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        label: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({ subject_category: 'string', object_category: 'string', subject_taxon: 'string' }),
    ),
    validator('query', type({ 'evidence?': 'string' })),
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
      type({
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ node: 'string', ontology: 'string' })),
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
  .post(
    '/ontol/subgraph/:ontology/:node',
    describeRoute({
      operationId: 'post_extract_ontology_subgraph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology',
      tags: ['ontol'],
    }),
    validator('param', type({ node: 'string', ontology: 'string' })),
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
