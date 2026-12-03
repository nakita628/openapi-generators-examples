import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ontolHandler = new Hono()
  .get(
    '/ontol/identifier/',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        subject_category: z.string(),
        object_category: z.string(),
        subject_taxon: z.string(),
      }),
    ),
    sValidator('query', z.object({ evidence: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontol/labeler/',
    sValidator(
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
    sValidator('param', z.object({ node: z.string(), ontology: z.string() })),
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
  .post(
    '/ontol/subgraph/:ontology/:node',
    sValidator('param', z.object({ node: z.string(), ontology: z.string() })),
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
