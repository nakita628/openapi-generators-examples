import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bioentityHandler = new Hono()
  .get(
    '/bioentity/anatomy/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/anatomy/:id/genes/:taxid',
    sValidator('param', z.object({ taxid: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/case/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/case/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/case/:id/models',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/case/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/case/:id/variants',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/cases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/models',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/models/:taxon',
    sValidator('param', z.object({ taxon: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/pathways',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/publications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/treatment',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/disease/:id/variants',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/function/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        evidence: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/function/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        relationship_type: z
          .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
          .default('involved_in')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/function/:id/publications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        evidence: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/function/:id/taxons',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        evidence: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/anatomy',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/cases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/expression/anatomy',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/function',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/homologs',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        homology_type: z.enum(['P', 'O', 'LDO']).exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/interactions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/models',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/ortholog/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/ortholog/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/pathways',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/publications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/gene/:id/variants',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/cases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/models',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/publications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/genotype/:id/variants',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/goterm/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        relationship_type: z
          .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
          .default('involved_in')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/model/:id/cases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/model/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/model/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/model/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/model/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/model/:id/publications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/model/:id/variants',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/pathway/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/pathway/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/pathway/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/anatomy',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/cases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/gene/:taxid/ids',
    sValidator('param', z.object({ taxid: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/pathways',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/publications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/phenotype/:id/variants',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/publication/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/publication/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/publication/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/publication/:id/models',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/publication/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/publication/:id/variants',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/substance/:id/participant_in',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/substance/:id/roles',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/substance/:id/treats',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/variant/:id/cases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/variant/:id/diseases',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/variant/:id/genes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/variant/:id/genotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/variant/:id/models',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/variant/:id/phenotypes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/variant/:id/publications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/:id/associations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentity/:type/:id',
    sValidator(
      'param',
      z.object({
        type: z.enum([
          'gene',
          'variant',
          'genotype',
          'phenotype',
          'disease',
          'goterm',
          'pathway',
          'anatomy',
          'substance',
          'individual',
          'publication',
          'model',
          'case',
        ]),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        get_association_counts: z.stringbool().default(false).exactOptional(),
        distinct_counts: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
